import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CTAButton from '@/components/shared/CTAButton'
import BottomCtaSection from '@/components/shared/BottomCtaSection'
import WorkShowcaseGallery from '@/components/work/WorkShowcaseGallery'
import HoverScrollThumb from '@/components/work/HoverScrollThumb'
import {
  getPortfolioItemBySlug,
  getPublishedPortfolioSlugs,
  getRelatedPortfolioItems,
} from '@/lib/db'
import { PortfolioThumb } from '@/components/shared/AbstractArt'

export const revalidate = 60

const THUMB_COLORS: Record<number, string[]> = {
  0: ['#4F46E5', '#7C3AED'],
  1: ['#0EA5E9', '#6366F1'],
  2: ['#1A56C8', '#1A56C8'],
  3: ['#F59E0B', '#EF4444'],
  4: ['#8B5CF6', '#EC4899'],
  5: ['#0D9488', '#3B82F6'],
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await getPublishedPortfolioSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = await getPortfolioItemBySlug(slug, { publishedOnly: true })
  if (!item) return { title: 'Not Found' }
  return {
    title: item.title,
    description: item.description,
  }
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params
  const item = await getPortfolioItemBySlug(slug, { publishedOnly: true })

  if (!item) notFound()

  const relatedItems = await getRelatedPortfolioItems(item.category, item.id, 3)

  let tags: string[] = []
  try { tags = JSON.parse(item.tags) } catch {}

  let galleryImages: string[] = []
  try {
    const parsed = JSON.parse(item.images)
    if (Array.isArray(parsed)) galleryImages = parsed.map(String).filter(Boolean)
  } catch {}

  // Combine coverImage + gallery images (deduplicated) for the showcase stage
  const showcaseImages = Array.from(
    new Set([item.coverImage, ...galleryImages].filter((u): u is string => Boolean(u && u.trim())))
  )

  const colorIdx = item.order % 6
  const colors = THUMB_COLORS[colorIdx] || THUMB_COLORS[0]

  return (
    <>
      <Header />
      <main className="bg-[#1a191c]">
        {/* Editorial Dark Hero — matches Services, Work, About, Blog, Contact */}
        <section
          className="relative overflow-hidden bg-[#1a191c]"
          style={{
            paddingTop: 'clamp(7rem, 11vw, 9.5rem)',
            paddingBottom: 'clamp(2.5rem, 5vw, 4rem)',
          }}
        >
          {/* Ambient Brand Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-16 w-[460px] h-[460px] rounded-full opacity-90"
            style={{
              background:
                'radial-gradient(circle, rgba(232,35,26,0.14) 0%, transparent 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-[520px] h-[520px] rounded-full opacity-90"
            style={{
              background:
                'radial-gradient(circle, rgba(26,86,200,0.16) 0%, transparent 70%)',
            }}
          />

          <div className="container-site relative">
            {/* Back link */}
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#D4D2E0] hover:text-white transition-colors mb-7 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1]"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              All work
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#8AAFF0] bg-[#1A56C8]/15 border border-[#1A56C8]/35 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="text-sm text-[#A8A6B8]">
                    Client: <strong className="font-semibold text-[#F0EFFF]">{item.client}</strong>
                  </span>
                </div>

                <h1 className="type-section-title text-white mb-5">
                  {item.title}
                </h1>

                <p className="type-lead text-[#A8A6B8] max-w-3xl">
                  {item.description}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                {item.link && (
                  <CTAButton href={item.link} external size="md">
                    View live project ↗
                  </CTAButton>
                )}
              </div>
            </div>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-7">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-3 py-1 rounded-full border border-white/[0.09] bg-white/[0.03] text-[#B4B2C4]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Dedicated Interactive Work Showcase Section */}
        <section
          className="bg-[#201f23] border-y border-white/[0.06]"
          style={{
            paddingBlock: 'clamp(2.5rem, 5vw, 4.5rem)',
          }}
        >
          <div className="container-site">
            <WorkShowcaseGallery
              images={showcaseImages}
              title={item.title}
              fallbackColors={colors}
              fallbackIndex={colorIdx}
            />
          </div>
        </section>

        {/* Case Study Details & Narrative */}
        <section
          className="bg-[#1a191c]"
          style={{
            paddingBlock: 'clamp(3rem, 6vw, 5.5rem)',
          }}
        >
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Main Narrative */}
              <div className="lg:col-span-8 space-y-6">
                {item.challenge || item.solution ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {item.challenge && (
                      <div className="relative overflow-hidden bg-[#201f23] rounded-2xl p-6 sm:p-8 border border-white/[0.07]">
                        <div
                          aria-hidden="true"
                          className="absolute top-0 inset-x-0 h-[2px]"
                          style={{ background: 'linear-gradient(90deg, #1A56C8, #4A7DE8)' }}
                        />
                        <span className="type-label text-[#8AAFF0] block mb-3">01 · Overview</span>
                        <h2 className="type-card-title text-white mb-4">The Challenge</h2>
                        <p className="text-[#A8A6B8] type-body">{item.challenge}</p>
                      </div>
                    )}
                    {item.solution && (
                      <div className="relative overflow-hidden bg-[#201f23] rounded-2xl p-6 sm:p-8 border border-white/[0.07]">
                        <div
                          aria-hidden="true"
                          className="absolute top-0 inset-x-0 h-[2px]"
                          style={{ background: 'linear-gradient(90deg, #E8231A, #F04840)' }}
                        />
                        <span className="type-label text-[#F78880] block mb-3">02 · Outcome</span>
                        <h2 className="type-card-title text-white mb-4">Our Solution</h2>
                        <p className="text-[#A8A6B8] type-body">{item.solution}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-[#201f23] rounded-2xl p-6 sm:p-8 border border-white/[0.07]">
                    <span className="type-label text-[#8AAFF0] block mb-3">Project Brief</span>
                    <h2 className="type-card-title text-white mb-4">About this project</h2>
                    <p className="text-[#A8A6B8] type-body">{item.description}</p>
                  </div>
                )}
              </div>

              {/* Project Details Sidebar */}
              <div className="lg:col-span-4">
                <div className="sticky top-24 bg-[#201f23] rounded-2xl p-6 sm:p-7 border border-white/[0.07]">
                  <h3 className="font-heading font-semibold text-white text-lg mb-5 pb-4 border-b border-white/[0.07]">
                    Project Details
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="type-label">Client</span>
                      <span className="text-[#F0EFFF] text-sm font-medium text-right">{item.client}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="type-label">Category</span>
                      <span className="text-[#8AAFF0] text-sm font-medium text-right">{item.category}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="type-label">Screens</span>
                      <span className="text-[#F0EFFF] text-sm font-medium tabular-nums">
                        {showcaseImages.length} {showcaseImages.length === 1 ? 'image' : 'images'}
                      </span>
                    </div>
                    {tags.length > 0 && (
                      <div className="pt-3 border-t border-white/[0.07]">
                        <p className="type-label mb-3">Scope &amp; Stack</p>
                        <div className="flex flex-wrap gap-1.5">
                          {tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[12px] font-medium px-2.5 py-1 rounded-md border border-white/[0.08] bg-[#1a191c] text-[#A8A6B8]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {item.link && (
                      <div className="pt-3 border-t border-white/[0.07]">
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white border border-white/[0.12] hover:border-white/[0.25] bg-[#1a191c] transition-colors"
                        >
                          Visit live site ↗
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related work */}
        {relatedItems.length > 0 && (
          <section className="section-sm bg-[#201f23] border-t border-white/[0.06]">
            <div className="container-site">
              <div className="flex items-center justify-between gap-4 mb-8">
                <h2 className="font-heading font-semibold text-xl sm:text-2xl text-white">
                  More {item.category} work
                </h2>
                <Link
                  href="/work"
                  className="link-line text-sm font-medium text-[#8AAFF0] hover:text-white transition-colors"
                >
                  View all work →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedItems.map((related) => {
                  const relColorIdx = related.order % 6
                  const relColors = THUMB_COLORS[relColorIdx] || THUMB_COLORS[0]
                  return (
                    <Link key={related.id} href={`/work/${related.slug}`} className="group">
                      <div className="bg-[#1a191c] rounded-xl overflow-hidden border border-white/[0.07] group-hover:border-[#1A56C8]/35 transition-all duration-300 group-hover:-translate-y-1">
                        <div className="aspect-[16/10] overflow-hidden relative">
                          {related.coverImage ? (
                            <HoverScrollThumb
                              src={related.coverImage}
                              alt={related.title}
                            />
                          ) : (
                            <PortfolioThumb colors={relColors} index={relColorIdx} />
                          )}
                        </div>
                        <div className="p-5">
                          <span className="type-label text-[#8AAFF0] mb-2 block">{related.category}</span>
                          <h3 className="font-heading font-semibold text-white group-hover:text-[#8AAFF0] transition-colors duration-300">
                            {related.title}
                          </h3>
                          <p className="text-sm text-[#8E8C9E] mt-1">{related.client}</p>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* Final CTA */}
        <BottomCtaSection
          seamlessTop={relatedItems.length === 0}
          heading="Interested in similar work?"
          subtitle="Tell us about your project and we'll get back to you within 24 hours."
          buttonText="Start a conversation →"
          buttonHref="/contact"
        />
      </main>
      <Footer />
    </>
  )
}
