'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { PortfolioThumb } from '@/components/shared/AbstractArt'
import CTAButton from '@/components/shared/CTAButton'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

const THUMB_COLORS: Record<number, string[]> = {
  0: ['#4F46E5', '#7C3AED'],
  1: ['#0EA5E9', '#6366F1'],
  2: ['#1A56C8', '#1A56C8'],
  3: ['#F59E0B', '#EF4444'],
  4: ['#8B5CF6', '#EC4899'],
  5: ['#0D9488', '#3B82F6'],
}

const DEFAULT_CATEGORIES = [
  'All',
  'Web Design',
  'UX Design',
  'Shopify Development',
  'WordPress Development',
  'CRO Test Design',
  'Design Systems',
  'SaaS Product Design',
  'Landing Page Design',
]

interface PortfolioItem {
  id: string
  slug: string
  title: string
  client: string
  category: string
  description: string
  tags: string
  coverImage?: string | null
  order: number
  featured: boolean
}

interface Props {
  items: PortfolioItem[]
  cms?: Record<string, string>
  visibleSectionIds?: string[]
}

export default function WorkPageClient({
  items,
  cms = {},
  visibleSectionIds = ['hero', 'portfolio_grid', 'cta'],
}: Props) {
  const [activeFilter, setActiveFilter] = useState('All')

  const categories = useMemo(() => {
    const set = new Set(DEFAULT_CATEGORIES)
    for (const item of items) {
      if (item.category) set.add(item.category)
    }
    return Array.from(set)
  }, [items])

  const filtered = activeFilter === 'All'
    ? items
    : items.filter((item) => item.category === activeFilter)

  const renderSection = (sectionId: string) => {
    switch (sectionId) {
      case 'hero':
        return (
          <section
            key="hero"
            {...cmsSection('work', 'hero', 'Work Hero')}
            className="relative overflow-hidden bg-[#1a191c]"
            style={{
              paddingTop: 'clamp(7rem, 12vw, 10rem)',
              paddingBottom: 'clamp(3rem, 6vw, 5rem)',
            }}
          >
            {/* Ambient Brand Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-16 w-[460px] h-[460px] rounded-full opacity-90"
              style={{
                background:
                  'radial-gradient(circle, rgba(232,35,26,0.16) 0%, transparent 70%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 w-[520px] h-[520px] rounded-full opacity-90"
              style={{
                background:
                  'radial-gradient(circle, rgba(26,86,200,0.18) 0%, transparent 70%)',
              }}
            />

            <div className="container-site relative">
              <div className="max-w-3xl mx-auto text-center">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="type-label mb-5 block"
                  style={{ color: '#A8A6B8' }}
                  {...cmsField('work', 'hero', 'eyebrow', 'text', 'Eyebrow')}
                >
                  {cms['hero.eyebrow'] || 'Our portfolio'}
                </motion.span>
                <div className="overflow-hidden mb-6">
                  <motion.h1
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="type-hero text-[#F0EFFF]"
                  >
                    <span {...cmsField('work', 'hero', 'heading_prefix', 'text', 'Heading — Start')}>
                      {cms['hero.heading_prefix'] || 'Our'}
                    </span>{' '}
                    <span
                      className="text-grad-br"
                      {...cmsField('work', 'hero', 'heading_accent', 'text', 'Heading — Gradient Word')}
                    >
                      {cms['hero.heading_accent'] || 'Work'}
                    </span>
                  </motion.h1>
                </div>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="type-lead text-[#A8A6B8] max-w-2xl mx-auto"
                  {...cmsField('work', 'hero', 'lead', 'textarea', 'Lead Paragraph')}
                >
                  {cms['hero.lead'] ||
                    "From full e-commerce rebuilds to design systems and CRO programmes — work we're proud to show."}
                </motion.p>
              </div>
            </div>
          </section>
        )

      case 'portfolio_grid':
        return (
          <div key="portfolio_grid" {...cmsSection('work', 'portfolio_grid', 'Portfolio Grid')}>
            {/* Filter bar */}
            <div className="sticky top-16 z-30 bg-base/95 backdrop-blur-md border-b border-white/[0.07]">
              <div className="container-site py-4 overflow-x-auto">
                <div className="flex items-center gap-2 min-w-max">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveFilter(cat)}
                      className={`
                        text-[14px] font-medium px-4 py-2 rounded-full border transition-all duration-300 whitespace-nowrap
                        ${activeFilter === cat
                          ? 'bg-[#1A56C8] text-white border-[#1A56C8]'
                          : 'border-white/[0.1] text-text-secondary hover:text-text hover:border-white/[0.2]'
                        }
                      `}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Portfolio grid */}
            <section className="section bg-base">
              <div className="container-site">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <AnimatePresence mode="popLayout">
                    {filtered.map((item, i) => {
                      let tags: string[] = []
                      try { tags = JSON.parse(item.tags) } catch {}
                      const colorIdx = item.order % 6
                      const colors = THUMB_COLORS[colorIdx] || THUMB_COLORS[0]

                      return (
                        <motion.div
                          key={item.id || item.slug}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ delay: i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <Link href={`/work/${item.slug}`} className="group block">
                            <div className="bg-card rounded-xl overflow-hidden border border-white/[0.07] transition-all duration-500 group-hover:border-[#1A56C8]/20 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] group-hover:-translate-y-1">

                              {/* Thumbnail with hover overlay */}
                              <div className="aspect-[16/10] relative overflow-hidden">
                                {item.coverImage ? (
                                  /* eslint-disable-next-line @next/next/no-img-element */
                                  <img
                                    src={item.coverImage}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  />
                                ) : (
                                  <PortfolioThumb colors={colors} index={colorIdx} />
                                )}
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-base/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-center justify-center gap-3">
                                  <span className="type-label text-[#8AAFF0]">{item.category}</span>
                                  <div className="w-10 h-10 rounded-full bg-[#1A56C8] flex items-center justify-center">
                                    <span className="text-white text-[16px] font-bold">↗</span>
                                  </div>
                                </div>
                              </div>

                              {/* Content */}
                              <div className="p-6">
                                <span className="type-label text-[#8AAFF0] mb-3 block">{item.category}</span>
                                <h3 className="type-card-title text-text group-hover:text-[#8AAFF0] transition-colors duration-300 mb-1.5">
                                  {item.title}
                                </h3>
                                <p className="type-body-sm text-text-muted mb-3">{item.client}</p>
                                <p className="type-body-sm text-text-secondary mb-4 line-clamp-2">{item.description}</p>
                                <div className="flex flex-wrap gap-1.5">
                                  {tags.slice(0, 3).map((tag) => (
                                    <span key={tag} className="text-[12px] font-medium px-2.5 py-1 rounded-md border border-white/[0.08] text-[#9A98AA]">
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Link>
                        </motion.div>
                      )
                    })}
                  </AnimatePresence>
                </div>

                {filtered.length === 0 && (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-24"
                  >
                    <p
                      className="text-text-muted text-lg"
                      {...cmsField('work', 'portfolio_grid', 'empty_text', 'text', 'Empty Filter Text')}
                    >
                      {cms['portfolio_grid.empty_text'] || 'No work found in this category.'}
                    </p>
                  </motion.div>
                )}
              </div>
            </section>
          </div>
        )

      case 'cta':
        return (
          <section
            key="cta"
            {...cmsSection('work', 'cta', 'Bottom CTA')}
            className="section-sm bg-surface border-t border-white/[0.07]"
          >
            <div className="container-site text-center">
              <h2
                className="font-heading text-2xl font-semibold text-text mb-4"
                {...cmsField('work', 'cta', 'heading', 'text', 'Heading')}
              >
                {cms['cta.heading'] || 'Interested in working together?'}
              </h2>
              <p
                className="text-text-secondary mb-8 max-w-lg mx-auto"
                {...cmsField('work', 'cta', 'subtitle', 'textarea', 'Subtitle')}
              >
                {cms['cta.subtitle'] ||
                  "Tell us about your project and we'll get back to you instantly."}
              </p>
              <CTAButton href="/contact" size="lg">
                <span {...cmsField('work', 'cta', 'button_text', 'text', 'Button Label')}>
                  {cms['cta.button_text'] || 'Start a project →'}
                </span>
              </CTAButton>
            </div>
          </section>
        )

      default:
        return null
    }
  }

  return <>{visibleSectionIds.map((id) => renderSection(id))}</>
}
