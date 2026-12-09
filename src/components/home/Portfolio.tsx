'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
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
}

interface PortfolioSectionProps {
  items: PortfolioItem[]
  cms?: Record<string, string>
}

export default function Portfolio({ items, cms = {} }: PortfolioSectionProps) {
  const displayItems = items.slice(0, 3)
  const eyebrow = cms['portfolio.eyebrow'] || 'Selected work'
  const heading = cms['portfolio.heading'] || 'Crafted with intention.'
  const ctaText = cms['portfolio.cta_text'] || 'View all work →'

  return (
    <section {...cmsSection('home', 'portfolio', 'Selected Work')} className="section bg-base">
      <div className="container-site">

        {/* Section header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7"
          >
            <span
              className="type-label mb-5 block"
              {...cmsField('home', 'portfolio', 'eyebrow', 'text', 'Section Eyebrow')}
            >
              {eyebrow}
            </span>
            <h2
              className="type-section-title text-text"
              {...cmsField('home', 'portfolio', 'heading', 'text', 'Section Heading')}
            >
              {heading}
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 md:col-start-9 flex items-end"
          >
            <Link
              href="/work"
              className="link-line text-[14px] sm:text-[16px] font-medium text-[#8AAFF0] hover:text-[#8AAFF0]-dark transition-colors duration-300"
              {...cmsField('home', 'portfolio', 'cta_text', 'text', 'View All Link Label')}
            >
              {ctaText}
            </Link>
          </motion.div>
        </div>

        {/* Portfolio grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayItems.map((item, i) => {
            let tags: string[] = []
            try { tags = JSON.parse(item.tags) } catch {}
            const colors = THUMB_COLORS[i] || THUMB_COLORS[0]

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={`/work/${item.slug}`} className="group block">
                  <div className="bg-card rounded-xl overflow-hidden border border-white/[0.07] transition-all duration-500 group-hover:border-[#1A56C8]/20 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] group-hover:-translate-y-1">

                    {/* Thumbnail */}
                    <div className="aspect-[16/10] relative overflow-hidden">
                      {/* Accent border reveal on hover */}
                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#1A56C8] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-10" />
                      {item.coverImage ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={item.coverImage}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <PortfolioThumb colors={colors} index={i} />
                      )}
                      {/* Overlay on hover */}
                      <div className="absolute inset-0 bg-base/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-[#1A56C8] flex items-center justify-center">
                          <span className="text-white text-[16px] font-bold">↗</span>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      {/* Category badge */}
                      <span className="type-label text-[#8AAFF0] mb-3 block">{item.category}</span>

                      {/* Title */}
                      <h3 className="type-card-title text-text group-hover:text-[#8AAFF0] transition-colors duration-300 mb-1.5">
                        {item.title}
                      </h3>

                      {/* Client */}
                      <p className="type-body-sm text-text-muted mb-4">{item.client}</p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[12px] font-medium px-2.5 py-1 rounded-md border border-white/[0.08] text-[#9A98AA]"
                          >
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
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <CTAButton href="/work" variant="secondary">
            <span {...cmsField('home', 'portfolio', 'cta_text', 'text', 'View All Link Label')}>
              {ctaText}
            </span>
          </CTAButton>
        </motion.div>
      </div>
    </section>
  )
}
