import Link from 'next/link'
import { PortfolioThumb } from '@/components/shared/AbstractArt'
import type { AllowedCmsPage } from '@/lib/admin-api'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

export interface WorkShowcaseItem {
  id: string
  slug: string
  title: string
  client: string
  category: string
  coverImage?: string | null
  order: number
  isFallback?: boolean
}

interface SeeOurWorksProps {
  items: WorkShowcaseItem[]
  heading?: string
  eyebrow?: string
  ctaText?: string
  variant?: 'single' | 'dual'
  bgSurface?: 'base' | 'surface'
  cmsPageId?: AllowedCmsPage
}

const THUMB_COLORS: Record<number, string[]> = {
  0: ['#1A56C8', '#4A7DE8'],
  1: ['#E8231A', '#F04840'],
  2: ['#4F46E5', '#1A56C8'],
  3: ['#0EA5E9', '#6366F1'],
  4: ['#8B5CF6', '#E8231A'],
  5: ['#0D9488', '#1A56C8'],
}

const FALLBACK_WORKS: WorkShowcaseItem[] = [
  {
    id: 'fallback-1',
    slug: '',
    title: 'Apex Commerce Rebuild',
    client: 'Apex Retail Group',
    category: 'Web & E-Commerce',
    coverImage: null,
    order: 0,
    isFallback: true,
  },
  {
    id: 'fallback-2',
    slug: '',
    title: 'Vantage Analytics UI',
    client: 'Vantage SaaS',
    category: 'UI & UX Design',
    coverImage: null,
    order: 1,
    isFallback: true,
  },
  {
    id: 'fallback-3',
    slug: '',
    title: 'Terra Brand Identity',
    client: 'Terra Ventures',
    category: 'Graphics & Branding',
    coverImage: null,
    order: 2,
    isFallback: true,
  },
  {
    id: 'fallback-4',
    slug: '',
    title: 'Peak Conversion System',
    client: 'Peak Performance',
    category: 'Digital Media & CRO',
    coverImage: null,
    order: 3,
    isFallback: true,
  },
  {
    id: 'fallback-5',
    slug: '',
    title: 'Slate Design System',
    client: 'Slate Technologies',
    category: 'Design Systems',
    coverImage: null,
    order: 4,
    isFallback: true,
  },
  {
    id: 'fallback-6',
    slug: '',
    title: 'Nexus Campaign Suite',
    client: 'Nexus Growth',
    category: 'WordPress & Web',
    coverImage: null,
    order: 5,
    isFallback: true,
  },
]

function WorkCard({
  item,
  index,
  size,
}: {
  item: WorkShowcaseItem
  index: number
  size: 'compact' | 'large'
}) {
  const colorIdx = Math.abs(item.order ?? index) % 6
  const colors = THUMB_COLORS[colorIdx] || THUMB_COLORS[0]
  const href = !item.isFallback && item.slug ? `/work/${item.slug}` : '/work'

  const dimensionsClass =
    size === 'large'
      ? 'w-[320px] sm:w-[380px] lg:w-[440px] aspect-[16/10]'
      : 'w-[280px] sm:w-[320px] lg:w-[360px] aspect-[16/10]'

  return (
    <Link
      href={href}
      className={`group relative block shrink-0 overflow-hidden rounded-xl border border-white/[0.08] bg-[#252329] transition-all duration-500 hover:border-[#1A56C8]/40 hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)] ${dimensionsClass}`}
    >
      {/* Top gradient accent line on hover */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] z-20 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)' }}
      />

      {item.coverImage ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={item.coverImage}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
          <PortfolioThumb colors={colors} index={colorIdx} />
        </div>
      )}

      {/* Subtle scrim + project caption */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a191c]/95 via-[#1a191c]/35 to-transparent flex flex-col justify-end p-5">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8AAFF0] mb-1 truncate">
              {item.category}
            </span>
            <h3 className="font-heading font-bold text-[17px] lg:text-[18px] text-[#F0EFFF] group-hover:text-white transition-colors truncate">
              {item.title}
            </h3>
            <p className="text-[13px] text-[#A8A6B8] truncate">{item.client}</p>
          </div>
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-full bg-white/[0.08] border border-white/[0.12] text-[#F0EFFF] flex items-center justify-center shrink-0 text-sm transition-all duration-300 group-hover:bg-[#1A56C8] group-hover:border-[#1A56C8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            ↗
          </span>
        </div>
      </div>
    </Link>
  )
}

function ensureMinimumItems(list: WorkShowcaseItem[], min = 4): WorkShowcaseItem[] {
  if (list.length === 0) return FALLBACK_WORKS.slice(0, min)
  const result = [...list]
  while (result.length < min) {
    result.push(...list)
  }
  return result
}

export default function SeeOurWorks({
  items,
  heading = 'See Our Works',
  eyebrow = 'Portfolio showcase',
  ctaText = 'View all work →',
  variant = 'dual',
  bgSurface = 'surface',
  cmsPageId,
}: SeeOurWorksProps) {
  const showcaseItems = items.length > 0 ? items : FALLBACK_WORKS

  const firstRowRaw =
    showcaseItems.length > 1
      ? showcaseItems.filter((_, i) => i % 2 === 0)
      : showcaseItems
  const secondRowRaw =
    showcaseItems.length > 1
      ? showcaseItems.filter((_, i) => i % 2 !== 0)
      : showcaseItems

  const singleRow = ensureMinimumItems(showcaseItems, 5)
  const firstRow = ensureMinimumItems(firstRowRaw, 4)
  const secondRow = ensureMinimumItems(secondRowRaw, 4)

  const sectionBg = bgSurface === 'base' ? '#1a191c' : '#201f23'

  return (
    <section
      {...(cmsPageId ? cmsSection(cmsPageId, 'see_our_works', 'See Our Works') : {})}
      className="section relative overflow-hidden border-y border-white/[0.06]"
      style={{ backgroundColor: sectionBg }}
    >
      <div className="container-site mb-10 md:mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span
              className="type-label mb-3 block"
              style={{ color: '#A8A6B8' }}
              {...(cmsPageId ? cmsField(cmsPageId, 'see_our_works', 'eyebrow', 'text', 'Section Eyebrow') : {})}
            >
              {eyebrow}
            </span>
            <h2
              className="type-section-title text-[#F0EFFF]"
              {...(cmsPageId ? cmsField(cmsPageId, 'see_our_works', 'heading', 'text', 'Section Heading') : {})}
            >
              {heading}
            </h2>
          </div>
          <Link
            href="/work"
            className="link-line text-[14px] sm:text-[16px] font-medium text-[#8AAFF0] hover:text-white transition-colors self-start sm:self-end"
            {...(cmsPageId ? cmsField(cmsPageId, 'see_our_works', 'cta_text', 'text', 'View All Link Label') : {})}
          >
            {ctaText}
          </Link>
        </div>
      </div>

      {/* Desktop Marquee */}
      <div className="hidden lg:block relative">
        {/* Edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
          style={{
            background: `linear-gradient(to right, ${sectionBg}, transparent)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
          style={{
            background: `linear-gradient(to left, ${sectionBg}, transparent)`,
          }}
        />

        {variant === 'single' ? (
          <div className="marquee-wrapper py-2">
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                className="marquee-track gap-6 pr-6"
                style={{ animationDuration: '44s' }}
                aria-hidden={copyIdx > 0}
              >
                {singleRow.map((item, i) => (
                  <WorkCard
                    key={`single-${copyIdx}-${item.id}-${i}`}
                    item={item}
                    index={i}
                    size="large"
                  />
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {/* Row 1 — right to left */}
            <div className="marquee-wrapper py-1">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  className="marquee-track gap-6 pr-6"
                  style={{ animationDuration: '38s' }}
                  aria-hidden={copyIdx > 0}
                >
                  {firstRow.map((item, i) => (
                    <WorkCard
                      key={`row1-${copyIdx}-${item.id}-${i}`}
                      item={item}
                      index={i}
                      size="compact"
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Row 2 — left to right */}
            <div className="marquee-wrapper py-1">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  className="marquee-track-reverse gap-6 pr-6"
                  style={{ animationDuration: '42s' }}
                  aria-hidden={copyIdx > 0}
                >
                  {secondRow.map((item, i) => (
                    <WorkCard
                      key={`row2-${copyIdx}-${item.id}-${i}`}
                      item={item}
                      index={i + 2}
                      size="compact"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile & Tablet Grid / Horizontal Scroll */}
      <div className="lg:hidden container-site">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {showcaseItems.slice(0, 6).map((item, i) => {
            const colorIdx = Math.abs(item.order ?? i) % 6
            const colors = THUMB_COLORS[colorIdx] || THUMB_COLORS[0]
            const href =
              !item.isFallback && item.slug ? `/work/${item.slug}` : '/work'

            return (
              <Link
                key={`mobile-${item.id}-${i}`}
                href={href}
                className="group relative block overflow-hidden rounded-xl border border-white/[0.08] bg-[#252329] aspect-[16/10]"
              >
                {item.coverImage ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <PortfolioThumb colors={colors} index={colorIdx} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a191c]/95 via-[#1a191c]/35 to-transparent flex flex-col justify-end p-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8AAFF0] mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-heading font-bold text-[16px] text-[#F0EFFF] truncate">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#A8A6B8] truncate">
                    {item.client}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
