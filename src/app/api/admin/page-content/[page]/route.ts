import { NextRequest } from 'next/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { getPageContents, upsertPageContents } from '@/lib/db'
import {
  adminError,
  adminJson,
  isAllowedCmsPage,
  requireAdminSession,
} from '@/lib/admin-api'
import { getPublicPathsForCmsPage } from '@/lib/cms-schema'

export const dynamic = 'force-dynamic'

interface Context {
  params: Promise<{ page: string }>
}

const putSchema = z.object({
  sections: z.record(z.string().min(1).max(120), z.string().max(10000)),
})

export async function GET(_req: NextRequest, { params }: Context) {
  const { response } = await requireAdminSession()
  if (response) return response

  const { page } = await params
  if (!isAllowedCmsPage(page)) {
    return adminError('Unknown page identifier', 404)
  }

  try {
    const contents = await getPageContents(page)
    const result: Record<string, string> = {}
    for (const entry of contents) {
      result[`${entry.section}.${entry.key}`] = entry.value
    }

    return adminJson({ success: true, data: result, ...result })
  } catch (error) {
    console.error('PageContent GET error:', error)
    return adminError('Failed to fetch page content', 500)
  }
}

export async function PUT(req: NextRequest, { params }: Context) {
  const { response } = await requireAdminSession()
  if (response) return response

  const { page } = await params
  if (!isAllowedCmsPage(page)) {
    return adminError('Unknown page identifier', 404)
  }

  try {
    const body = await req.json()
    const { sections } = putSchema.parse(body)

    const entries: Array<{ section: string; key: string; value: string }> = []

    for (const [sectionKey, value] of Object.entries(sections)) {
      const dotIdx = sectionKey.indexOf('.')
      if (dotIdx <= 0 || dotIdx === sectionKey.length - 1) continue
      const section = sectionKey.substring(0, dotIdx).trim()
      const key = sectionKey.substring(dotIdx + 1).trim()
      if (!/^[a-z0-9_-]+$/i.test(section) || !/^[a-z0-9_-]+$/i.test(key)) {
        continue
      }
      entries.push({ section, key, value })
    }

    if (entries.length > 200) {
      return adminError('Too many content entries in a single request', 400)
    }

    const updated = await upsertPageContents(page, entries)

    if (page === 'global') {
      revalidatePath('/', 'layout')
    } else {
      for (const publicPath of getPublicPathsForCmsPage(page)) {
        revalidatePath(publicPath)
      }
    }
    revalidatePath(`/admin/pages/${page}`)
    revalidatePath('/admin/pages')

    return adminJson({ success: true, updated })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return adminError('Invalid page content payload', 400, error.issues)
    }
    console.error('PageContent PUT error:', error)
    return adminError('Failed to update page content', 500)
  }
}
