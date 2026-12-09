import type { AllowedCmsPage } from '@/lib/admin-api'
import type { CmsFieldType } from '@/lib/cms-schema'

export function cmsField(
  page: AllowedCmsPage,
  section: string,
  key: string,
  type: CmsFieldType = 'text',
  label?: string
): Record<string, string> {
  return {
    'data-cms-page': page,
    'data-cms-section': section,
    'data-cms-field': `${section}.${key}`,
    'data-cms-type': type,
    ...(label ? { 'data-cms-label': label } : {}),
  }
}

export function cmsSection(
  page: AllowedCmsPage,
  sectionId: string,
  sectionName?: string
): Record<string, string> {
  return {
    'data-cms-section-root': sectionId,
    'data-cms-section-page': page,
    ...(sectionName ? { 'data-cms-section-name': sectionName } : {}),
  }
}
