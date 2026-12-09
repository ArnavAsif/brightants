import { getPageContents, getSiteSettingsMap } from '@/lib/db'
import { isSafeHttpOrRelativeUrl, type AllowedCmsPage } from '@/lib/admin-api'
import {
  CMS_PAGES_MAP,
  type CmsFieldDefinition,
  type CmsPageDefinition,
  type CmsSectionDefinition,
} from '@/lib/cms-schema'
import type { PageContent } from '@/types'

export const CMS_LAYOUT_SECTION = '__layout'
export const CMS_ORDER_KEY = 'order'
export const CMS_VISIBLE_KEY = '__visible'
export const CMS_DELETED_KEY = '__deleted'
export const CMS_DELETED_AT_KEY = '__deleted_at'

export interface ResolvedCmsSection {
  id: string
  name: string
  description: string
  reorderable: boolean
  hideable: boolean
  deletable: boolean
  isVisible: boolean
  isDeleted: boolean
  deletedAt: string | null
  fields: CmsFieldDefinition[]
}

export interface ResolvedCmsPageState {
  pageId: AllowedCmsPage
  name: string
  description: string
  publicPath: string
  group: CmsPageDefinition['group']
  /** Ordered list of all sections (active + hidden + soft-deleted) */
  sections: ResolvedCmsSection[]
  /** Ordered list of section IDs that should render on the public website */
  visibleSectionIds: string[]
  /** Merged map of `${sectionId}.${fieldKey}` -> value */
  values: Record<string, string>
}

export function resolveCmsPageFromRows(
  pageId: AllowedCmsPage,
  rows: PageContent[],
  siteSettings?: Record<string, string>
): ResolvedCmsPageState {
  const def = CMS_PAGES_MAP[pageId]
  const dbMap = new Map<string, string>()

  for (const row of rows) {
    dbMap.set(`${row.section}.${row.key}`, row.value)
  }

  // Parse custom section order if stored
  const defaultOrder = def.sections.map((s) => s.id)
  let orderedIds = [...defaultOrder]
  const rawOrder = dbMap.get(`${CMS_LAYOUT_SECTION}.${CMS_ORDER_KEY}`)
  if (rawOrder) {
    try {
      const parsed = JSON.parse(rawOrder)
      if (Array.isArray(parsed)) {
        const validSet = new Set(defaultOrder)
        const seen = new Set<string>()
        const nextOrder: string[] = []
        for (const id of parsed) {
          if (typeof id === 'string' && validSet.has(id) && !seen.has(id)) {
            seen.add(id)
            nextOrder.push(id)
          }
        }
        // Append any newly added sections not yet in saved order
        for (const id of defaultOrder) {
          if (!seen.has(id)) nextOrder.push(id)
        }
        orderedIds = nextOrder
      }
    } catch {
      orderedIds = [...defaultOrder]
    }
  }

  const sectionDefMap = new Map<string, CmsSectionDefinition>(
    def.sections.map((s) => [s.id, s])
  )

  const values: Record<string, string> = {}
  const sections: ResolvedCmsSection[] = []

  for (const sectionId of orderedIds) {
    const sDef = sectionDefMap.get(sectionId)
    if (!sDef) continue

    const rawVisible = dbMap.get(`${sectionId}.${CMS_VISIBLE_KEY}`)
    const rawDeleted = dbMap.get(`${sectionId}.${CMS_DELETED_KEY}`)
    const rawDeletedAt = dbMap.get(`${sectionId}.${CMS_DELETED_AT_KEY}`)

    const isVisible = sDef.hideable ? rawVisible !== 'false' : true
    const isDeleted = sDef.deletable ? rawDeleted === 'true' : false
    const deletedAt = isDeleted && rawDeletedAt ? rawDeletedAt : null

    for (const field of sDef.fields) {
      const fullKey = `${sectionId}.${field.key}`
      const dbVal = dbMap.get(fullKey)

      // Site-settings fallback for global/contact email & brand name when page_contents hasn't overridden them
      let fallback = field.defaultValue
      if (dbVal === undefined && siteSettings) {
        if (pageId === 'global' && sectionId === 'footer' && field.key === 'email' && siteSettings.site_email) {
          fallback = siteSettings.site_email
        }
        if (pageId === 'global' && sectionId === 'footer' && field.key === 'copyright_brand' && siteSettings.site_name) {
          fallback = siteSettings.site_name
        }
        if (pageId === 'contact' && sectionId === 'contact_main' && field.key === 'email' && siteSettings.site_email) {
          fallback = siteSettings.site_email
        }
      }

      let resolved = dbVal !== undefined ? dbVal : fallback
      if (field.type === 'image' && resolved && !isSafeHttpOrRelativeUrl(resolved)) {
        resolved = fallback
      }
      values[fullKey] = resolved
    }

    sections.push({
      id: sDef.id,
      name: sDef.name,
      description: sDef.description,
      reorderable: sDef.reorderable,
      hideable: sDef.hideable,
      deletable: sDef.deletable,
      isVisible,
      isDeleted,
      deletedAt,
      fields: sDef.fields,
    })
  }

  const visibleSectionIds = sections
    .filter((s) => s.isVisible && !s.isDeleted)
    .map((s) => s.id)

  return {
    pageId,
    name: def.name,
    description: def.description,
    publicPath: def.publicPath,
    group: def.group,
    sections,
    visibleSectionIds,
    values,
  }
}

export async function getCmsPageState(
  pageId: AllowedCmsPage
): Promise<ResolvedCmsPageState> {
  const needsSettings = pageId === 'global' || pageId === 'contact'
  const [rows, settings] = await Promise.all([
    getPageContents(pageId),
    needsSettings ? getSiteSettingsMap() : Promise.resolve(undefined),
  ])
  return resolveCmsPageFromRows(pageId, rows, settings)
}

export function cmsText(
  values: Record<string, string>,
  key: string,
  fallback = ''
): string {
  const v = values[key]
  return v !== undefined ? v : fallback
}

export function cmsImage(
  values: Record<string, string>,
  key: string,
  fallback = ''
): string {
  const v = (values[key] ?? '').trim()
  if (!v) return fallback
  return isSafeHttpOrRelativeUrl(v) ? v : fallback
}
