import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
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

  const colorIdx = item.order % 6
  const colors = THUMB_COLORS[colorIdx] || THUMB_COLORS[0]

  return (
    <>
      <Header />
      <main>

        {/* Hero — full width cover image or gradient */}
        <section className="relative h-[60vh] min-h-[400px] overflow-hidden bg-card">
          <div className="absolute inset-0">
            {item.coverImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={item.coverImage}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <PortfolioThumb colors={colors} index={colorIdx} />
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-base/95 via-base/55 to-base/20" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="container-site pb-12">
              <span className="type-label text-[#8AAFF0] mb-4 block">{item.category}</span>
              <h1 className="type-section-title text-text mb-2">
                {item.title}
              </h1>
              <p className="text-text-secondary text-lg">{item.client}</p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="section bg-base">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

              {/* Main content */}
              <div className="lg:col-span-8">
                {/* Description */}
                <p className="text-text-secondary text-lg leading-relaxed mb-12 max-w-2xl">
                  {item.description}
                </p>

                {/* Challenge / Solution */}
                {(item.challenge || item.solution) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    {item.challenge && (
                      <div className="bg-surface rounded-xl p-6 sm:p-8 border border-white/[0.07]">
                        <h2 className="type-card-title text-[#8AAFF0] mb-4">The Challenge</h2>
                        <p className="text-text-secondary type-body">{item.challenge}</p>
                      </div>
                    )}
                    {item.solution && (
                      <div className="bg-surface rounded-xl p-6 sm:p-8 border border-white/[0.07]">
                        <h2 className="type-card-title text-[#8AAFF0] mb-4">Our Solution</h2>
                        <p className="text-text-secondary type-body">{item.solution}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Gallery images */}
                {galleryImages.length > 0 && (
                  <div className="mb-12 space-y-6">
                    <h2 className="type-card-title text-text">Project Gallery</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {galleryImages.map((imgUrl, idx) => (
                        <div
                          key={`${imgUrl}-${idx}`}
                          className="rounded-xl overflow-hidden border border-white/[0.08] bg-card"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={imgUrl}
                            alt={`${item.title} — preview ${idx + 1}`}
                            loading="lazy"
                            className="w-full h-auto object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* External link */}
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/[0.12] text-text-secondary hover:text-text hover:border-white/[0.25] text-sm font-medium px-6 py-3 rounded-md transition-all duration-300 mb-12"
                  >
                    View live project ↗
                  </a>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-4">
                <div className="sticky top-24 space-y-8">
                  {/* Project info */}
                  <div className="bg-surface rounded-xl p-6 border border-white/[0.07]">
                    <h3 className="font-heading font-semibold text-text mb-6">Project Details</h3>
                    <div className="space-y-4">
                      <div>
                        <p className="type-label mb-1">Client</p>
                        <p className="text-text-secondary type-body-sm">{item.client}</p>
                      </div>
                      <div>
                        <p className="type-label mb-1">Category</p>
                        <p className="text-text-secondary type-body-sm">{item.category}</p>
                      </div>
                      <div>
                        <p className="type-label mb-3">Tags</p>
                        <div className="flex flex-wrap gap-1.5">
                          {tags.map((tag) => (
                            <span key={tag} className="text-[12px] font-medium px-2.5 py-1 rounded-md border border-white/[0.08] text-[#9A98AA]">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="bg-[#1A56C8]/5 border border-[#1A56C8]/20 rounded-xl p-6">
                    <p className="font-heading font-semibold text-[18px] text-text mb-2">Interested in similar work?</p>
                    <p className="text-text-secondary type-body-sm mb-4">Let&apos;s talk about your project.</p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-[#1A56C8] text-white text-[14px] sm:text-[16px] font-semibold px-5 py-3 rounded-lg hover:bg-[#1244A0] transition-colors duration-300 w-full justify-center"
                    >
                      Let&apos;s talk →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related work */}
        {relatedItems.length > 0 && (
          <section className="section-sm bg-surface border-t border-white/[0.07]">
            <div className="container-site">
              <h2 className="font-heading font-semibold text-xl text-text mb-8">More {item.category} work</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedItems.map((related) => {
                  const relColorIdx = related.order % 6
                  const relColors = THUMB_COLORS[relColorIdx] || THUMB_COLORS[0]
                  return (
                    <Link key={related.id} href={`/work/${related.slug}`} className="group">
                      <div className="bg-card rounded-xl overflow-hidden border border-white/[0.07] group-hover:border-[#1A56C8]/20 transition-all duration-300">
                        <div className="aspect-[16/9] overflow-hidden">
                          {related.coverImage ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={related.coverImage}
                              alt={related.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <PortfolioThumb colors={relColors} index={relColorIdx} />
                          )}
                        </div>
                        <div className="p-5">
                          <span className="type-label text-[#8AAFF0] mb-2 block">{related.category}</span>
                          <h3 className="font-heading font-semibold text-text group-hover:text-[#8AAFF0] transition-colors duration-300">{related.title}</h3>
                          <p className="text-sm text-text-muted mt-1">{related.client}</p>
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
        <section className="section-sm bg-base border-t border-white/[0.07]">
          <div className="container-site text-center">
            <h2 className="font-heading text-2xl font-semibold text-text mb-4">
              Interested in similar work? Let&apos;s talk →
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#1A56C8] text-white text-[16px] font-semibold px-8 py-4 rounded-xl hover:bg-[#1244A0] transition-colors duration-300"
            >
              Start a conversation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
