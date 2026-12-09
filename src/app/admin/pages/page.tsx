import type { Metadata } from 'next'
import Link from 'next/link'
import { CMS_PAGES } from '@/lib/cms-schema'
import { getCmsPageState } from '@/lib/cms-content'
import {
  AdminCard,
  AdminLinkButton,
  AdminPageHeader,
  StatusBadge,
} from '@/components/admin/ui'

export const metadata: Metadata = { title: 'Visual CMS' }
export const dynamic = 'force-dynamic'

export default async function AdminPagesHub() {
  const states = await Promise.all(CMS_PAGES.map((p) => getCmsPageState(p.id)))

  const groups: Array<{
    key: 'main' | 'services' | 'global'
    title: string
    subtitle: string
  }> = [
    {
      key: 'main',
      title: 'Core Website Pages',
      subtitle: 'Click any page to open the live Shopify-style Visual Editor.',
    },
    {
      key: 'services',
      title: 'Service Detail Pages',
      subtitle: 'Dedicated landing pages for each BrightAnts service offering.',
    },
    {
      key: 'global',
      title: 'Global Layout',
      subtitle: 'Shared Header navigation, brand logos, and Footer copy across every page.',
    },
  ]

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Visual CMS"
        description="Edit your real public website visually — click directly on text or images, hide/show sections, reorder sections, and manage Trash safely."
        actions={
          <AdminLinkButton href="/admin/pages/home" variant="primary" size="md">
            Launch Homepage Editor →
          </AdminLinkButton>
        }
      />

      {groups.map((grp) => {
        const items = states.filter((s) => s.group === grp.key)
        return (
          <section key={grp.key} className="space-y-3.5">
            <div>
              <h2 className="text-sm font-heading font-semibold text-text">
                {grp.title}
              </h2>
              <p className="text-xs text-[#8E8C9E] mt-0.5">{grp.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((pageState) => {
                const visibleCount = pageState.sections.filter(
                  (s) => s.isVisible && !s.isDeleted
                ).length
                const hiddenCount = pageState.sections.filter(
                  (s) => !s.isVisible && !s.isDeleted
                ).length
                const deletedCount = pageState.sections.filter(
                  (s) => s.isDeleted
                ).length

                return (
                  <AdminCard
                    key={pageState.pageId}
                    className="p-5 flex flex-col justify-between gap-4 hover:border-blue-light/35 transition-colors"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-heading font-semibold text-base text-text truncate">
                            {pageState.name}
                          </h3>
                          <p className="text-xs font-mono text-[#8E8C9E] truncate mt-0.5">
                            {pageState.publicPath}
                          </p>
                        </div>
                        <StatusBadge tone="success" dot>
                          {visibleCount} live
                        </StatusBadge>
                      </div>

                      <p className="text-xs text-text-secondary leading-relaxed">
                        {pageState.description}
                      </p>

                      {(hiddenCount > 0 || deletedCount > 0) && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {hiddenCount > 0 && (
                            <StatusBadge tone="warning">
                              {hiddenCount} hidden
                            </StatusBadge>
                          )}
                          {deletedCount > 0 && (
                            <StatusBadge tone="danger">
                              {deletedCount} in Trash
                            </StatusBadge>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/[0.06]">
                      <Link
                        href={pageState.publicPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#8E8C9E] hover:text-text transition-colors"
                      >
                        View live ↗
                      </Link>
                      <AdminLinkButton
                        href={`/admin/pages/${pageState.pageId}`}
                        variant="secondary"
                        size="sm"
                      >
                        Open Visual Editor →
                      </AdminLinkButton>
                    </div>
                  </AdminCard>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
