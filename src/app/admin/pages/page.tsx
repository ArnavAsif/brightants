import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageContentCounts } from '@/lib/db'
import {
  AdminCard,
  AdminLinkButton,
  AdminPageHeader,
  StatusBadge,
} from '@/components/admin/ui'

export const metadata: Metadata = { title: 'Site Pages' }
export const dynamic = 'force-dynamic'

const EDITABLE_PAGES = [
  {
    key: 'home',
    name: 'Homepage',
    href: '/admin/pages/home',
    liveHref: '/',
    description:
      'Hero headlines & stats, Services intro, Why Us reasons, 4-step Process, Client Testimonials, Availability quote, and CTA.',
    sections: 7,
  },
  {
    key: 'services',
    name: 'Services',
    href: '/admin/pages/services',
    liveHref: '/services',
    description:
      'Services page hero copy plus names, descriptions, and deliverables for all 8 service disciplines.',
    sections: 9,
  },
  {
    key: 'about',
    name: 'About',
    href: '/admin/pages/about',
    liveHref: '/about',
    description:
      'Hero copy, Mission quote & story, 4 Stats, up to 4 Team cards (with photos), 4 Core Values, and CTA.',
    sections: 6,
  },
  {
    key: 'contact',
    name: 'Contact',
    href: '/admin/pages/contact',
    liveHref: '/contact',
    description:
      'Contact hero, direct email, response time messaging, and 5 frequently asked questions.',
    sections: 3,
  },
]

export default async function AdminPagesPage() {
  const counts = await getPageContentCounts()

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Site Pages"
        description="Manage structured copy and section content across your public marketing pages."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {EDITABLE_PAGES.map((page) => {
          const savedFields = counts[page.key] ?? 0
          return (
            <AdminCard
              key={page.key}
              className="p-5 flex flex-col justify-between gap-5 hover:border-white/[0.16] transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h2 className="font-heading font-semibold text-base text-text">
                      {page.name}
                    </h2>
                    <p className="text-xs font-mono text-[#8E8C9E] mt-0.5">
                      {page.liveHref}
                    </p>
                  </div>
                  <StatusBadge tone={savedFields > 0 ? 'success' : 'neutral'}>
                    <span className="tabular-nums">{savedFields} saved fields</span>
                  </StatusBadge>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed mt-3 text-pretty">
                  {page.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                <span className="text-xs text-[#8E8C9E] tabular-nums">
                  {page.sections} editable sections
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    href={page.liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-lg text-xs text-text-secondary hover:text-text hover:bg-white/[0.06] transition-colors"
                  >
                    Preview ↗
                  </Link>
                  <AdminLinkButton href={page.href} variant="secondary" size="sm">
                    Edit page →
                  </AdminLinkButton>
                </div>
              </div>
            </AdminCard>
          )
        })}
      </div>
    </div>
  )
}
