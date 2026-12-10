import { NextRequest } from 'next/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { deletePageContentSection, upsertPageContents } from '@/lib/db'
import {
  adminError,
  adminJson,
  isAllowedCmsPage,
  isSafeHttpOrRelativeUrl,
  requireAdminSession,
  type AllowedCmsPage,
} from '@/lib/admin-api'
import {
  CMS_DELETED_AT_KEY,
  CMS_DELETED_KEY,
  CMS_LAYOUT_SECTION,
  CMS_ORDER_KEY,
  CMS_VISIBLE_KEY,
  getCmsPageState,
} from '@/lib/cms-content'
import {
  CMS_PAGES_MAP,
  getPublicPathsForCmsPage,
} from '@/lib/cms-schema'

export const dynamic = 'force-dynamic'

interface Context {
  params: Promise<{ page: string }>
}

const actionSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('update_fields'),
    fields: z.record(z.string().min(1).max(160), z.string().max(30000)),
  }),
  z.object({
    action: z.literal('toggle_visibility'),
    sectionId: z.string().min(1).max(80),
    isVisible: z.boolean(),
  }),
  z.object({
    action: z.literal('soft_delete_section'),
    sectionId: z.string().min(1).max(80),
  }),
  z.object({
    action: z.literal('restore_section'),
    sectionId: z.string().min(1).max(80),
  }),
  z.object({
    action: z.literal('permanent_delete_section'),
    sectionId: z.string().min(1).max(80),
    confirm: z.literal(true),
  }),
  z.object({
    action: z.literal('reorder_sections'),
    order: z.array(z.string().min(1).max(80)).min(1).max(40),
  }),
])

function revalidateCmsPage(pageId: AllowedCmsPage) {
  if (pageId === 'global') {
    revalidatePath('/', 'layout')
    return
  }
  const paths = getPublicPathsForCmsPage(pageId)
  for (const p of paths) {
    revalidatePath(p)
  }
  if (pageId.startsWith('service-')) {
    revalidatePath('/services')
  }
  revalidatePath('/admin/pages')
  revalidatePath(`/admin/pages/${pageId}`)
}

export async function GET(_req: NextRequest, { params }: Context) {
  const { response } = await requireAdminSession()
  if (response) return response

  const { page } = await params
  if (!isAllowedCmsPage(page)) {
    return adminError('Unknown CMS page identifier', 404)
  }

  try {
    const state = await getCmsPageState(page)
    return adminJson({ success: true, data: state })
  } catch (error) {
    console.error('CMS GET error:', error)
    return adminError('Failed to load CMS page data', 500)
  }
}

export async function PUT(req: NextRequest, { params }: Context) {
  const { response } = await requireAdminSession()
  if (response) return response

  const { page } = await params
  if (!isAllowedCmsPage(page)) {
    return adminError('Unknown CMS page identifier', 404)
  }

  const def = CMS_PAGES_MAP[page]

  try {
    const body = await req.json()
    const payload = actionSchema.parse(body)

    if (payload.action === 'update_fields') {
      // Allowlist strictly against registered section.field definitions
      const allowedFieldMap = new Map<string, { section: string; key: string; type: string }>()
      for (const sec of def.sections) {
        for (const f of sec.fields) {
          allowedFieldMap.set(`${sec.id}.${f.key}`, {
            section: sec.id,
            key: f.key,
            type: f.type,
          })
        }
      }

      const entries: Array<{ section: string; key: string; value: string }> = []
      for (const [fullKey, value] of Object.entries(payload.fields)) {
        const meta = allowedFieldMap.get(fullKey)
        if (!meta) continue
        if (meta.type === 'image' && value.trim() && !isSafeHttpOrRelativeUrl(value)) {
          return adminError(
            `Invalid image URL for ${fullKey}. Must start with https://, http://, or /`,
            400
          )
        }
        if (meta.type === 'pricing_features') {
          let parsed: unknown
          try {
            parsed = JSON.parse(value)
          } catch {
            return adminError(`Invalid feature list format for ${fullKey}`, 400)
          }
          if (!Array.isArray(parsed) || parsed.length > 30) {
            return adminError(`Feature list for ${fullKey} must contain up to 30 items`, 400)
          }
          const sanitized = parsed
            .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
            .map((item) => ({
              text: String(item.text ?? '').trim().slice(0, 240),
              included: Boolean(item.included),
            }))
            .filter((item) => item.text.length > 0)
          entries.push({
            section: meta.section,
            key: meta.key,
            value: JSON.stringify(sanitized),
          })
          continue
        }
        if (meta.type === 'pills_list') {
          let parsed: unknown
          try {
            parsed = JSON.parse(value)
          } catch {
            return adminError(`Invalid pills list format for ${fullKey}`, 400)
          }
          if (!Array.isArray(parsed) || parsed.length > 30) {
            return adminError(`Pills list for ${fullKey} must contain up to 30 items`, 400)
          }
          const sanitized = parsed
            .map((item) => String(item ?? '').trim().slice(0, 120))
            .filter((item) => item.length > 0)
          entries.push({
            section: meta.section,
            key: meta.key,
            value: JSON.stringify(sanitized),
          })
          continue
        }
        if (meta.type === 'testimonials_list') {
          let parsed: unknown
          try {
            parsed = JSON.parse(value)
          } catch {
            return adminError(`Invalid testimonials format for ${fullKey}`, 400)
          }
          if (!Array.isArray(parsed) || parsed.length === 0 || parsed.length > 20) {
            return adminError('Testimonials list must contain between 1 and 20 items', 400)
          }
          const sanitized = []
          for (let i = 0; i < parsed.length; i++) {
            const rawItem = parsed[i] as Record<string, unknown> | null
            if (!rawItem || typeof rawItem !== 'object') continue
            const avatar = String(rawItem.avatar ?? '').trim()
            if (avatar && !isSafeHttpOrRelativeUrl(avatar)) {
              return adminError(`Invalid author image URL on testimonial #${i + 1}`, 400)
            }
            const quote = String(rawItem.quote ?? '').trim().slice(0, 1000)
            const author = String(rawItem.author ?? '').trim().slice(0, 120)
            const role = String(rawItem.role ?? '').trim().slice(0, 160)
            if (!quote && !author) continue
            sanitized.push({
              id: String(rawItem.id || `t-${i + 1}`).slice(0, 64),
              quote,
              author,
              role,
              avatar,
            })
          }
          if (sanitized.length === 0) {
            return adminError('At least one testimonial with a quote or author is required', 400)
          }
          entries.push({
            section: meta.section,
            key: meta.key,
            value: JSON.stringify(sanitized),
          })
          continue
        }
        entries.push({
          section: meta.section,
          key: meta.key,
          value,
        })
      }

      if (entries.length === 0) {
        return adminError('No valid editable fields provided', 400)
      }

      await upsertPageContents(page, entries)
      revalidateCmsPage(page)

      const updated = await getCmsPageState(page)
      return adminJson({ success: true, data: updated, updated: entries.length })
    }

    if (payload.action === 'toggle_visibility') {
      const sec = def.sections.find((s) => s.id === payload.sectionId)
      if (!sec) return adminError('Section not found on this page', 404)
      if (!sec.hideable && !payload.isVisible) {
        return adminError('This section cannot be hidden', 400)
      }

      await upsertPageContents(page, [
        {
          section: sec.id,
          key: CMS_VISIBLE_KEY,
          value: payload.isVisible ? 'true' : 'false',
        },
      ])
      revalidateCmsPage(page)

      const updated = await getCmsPageState(page)
      return adminJson({ success: true, data: updated })
    }

    if (payload.action === 'soft_delete_section') {
      const sec = def.sections.find((s) => s.id === payload.sectionId)
      if (!sec) return adminError('Section not found on this page', 404)
      if (!sec.deletable) {
        return adminError('This section cannot be deleted', 400)
      }

      // Soft delete ONLY: keeps all saved text & image URLs completely intact in DB and Storage
      await upsertPageContents(page, [
        { section: sec.id, key: CMS_DELETED_KEY, value: 'true' },
        { section: sec.id, key: CMS_DELETED_AT_KEY, value: new Date().toISOString() },
      ])
      revalidateCmsPage(page)

      const updated = await getCmsPageState(page)
      return adminJson({ success: true, data: updated })
    }

    if (payload.action === 'restore_section') {
      const sec = def.sections.find((s) => s.id === payload.sectionId)
      if (!sec) return adminError('Section not found on this page', 404)

      await upsertPageContents(page, [
        { section: sec.id, key: CMS_DELETED_KEY, value: 'false' },
        { section: sec.id, key: CMS_DELETED_AT_KEY, value: '' },
        { section: sec.id, key: CMS_VISIBLE_KEY, value: 'true' },
      ])
      revalidateCmsPage(page)

      const updated = await getCmsPageState(page)
      return adminJson({ success: true, data: updated })
    }

    if (payload.action === 'permanent_delete_section') {
      const sec = def.sections.find((s) => s.id === payload.sectionId)
      if (!sec) return adminError('Section not found on this page', 404)
      if (!sec.deletable) {
        return adminError('This section cannot be deleted', 400)
      }

      // Removes section content rows from DB (never deletes uploaded images in Storage)
      // and keeps section marked deleted so it stays removed from the live page until restored
      await deletePageContentSection(page, sec.id)
      await upsertPageContents(page, [
        { section: sec.id, key: CMS_DELETED_KEY, value: 'true' },
        { section: sec.id, key: CMS_DELETED_AT_KEY, value: '' },
      ])
      revalidateCmsPage(page)

      const updated = await getCmsPageState(page)
      return adminJson({ success: true, data: updated })
    }

    if (payload.action === 'reorder_sections') {
      const validIds = new Set(def.sections.map((s) => s.id))
      const reorderableIds = new Set(
        def.sections.filter((s) => s.reorderable).map((s) => s.id)
      )
      if (reorderableIds.size < 2) {
        return adminError('Reordering is not supported on this page', 400)
      }

      const cleaned: string[] = []
      const seen = new Set<string>()
      for (const id of payload.order) {
        if (validIds.has(id) && !seen.has(id)) {
          seen.add(id)
          cleaned.push(id)
        }
      }
      for (const sec of def.sections) {
        if (!seen.has(sec.id)) cleaned.push(sec.id)
      }

      await upsertPageContents(page, [
        {
          section: CMS_LAYOUT_SECTION,
          key: CMS_ORDER_KEY,
          value: JSON.stringify(cleaned),
        },
      ])
      revalidateCmsPage(page)

      const updated = await getCmsPageState(page)
      return adminJson({ success: true, data: updated })
    }

    return adminError('Unsupported CMS action', 400)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return adminError(
        error.issues[0]?.message || 'Invalid CMS update payload',
        400,
        error.issues
      )
    }
    console.error('CMS PUT error:', error)
    return adminError('Failed to save CMS changes', 500)
  }
}
