import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { getPublishedBlogPosts } from '@/lib/db'
import { formatDateShort } from '@/lib/utils'
import { getCmsPageState } from '@/lib/cms-content'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Insights on design, development, CRO, and building better digital products from the BrightAnts team.',
}

export const revalidate = 60

function categoryAccent(index: number): string {
  return index % 2 === 0 ? '#1A56C8' : '#E8231A'
}

export default async function BlogPage() {
  const [posts, cmsState] = await Promise.all([
    getPublishedBlogPosts(),
    getCmsPageState('blog'),
  ])
  const [featured, ...rest] = posts
  const v = cmsState.values

  const renderSection = (sectionId: string) => {
    switch (sectionId) {
      case 'hero':
        return (
          <section
            key="hero"
            {...cmsSection('blog', 'hero', 'Blog Hero')}
            style={{
              backgroundColor: '#1a191c',
              position: 'relative',
              overflow: 'hidden',
              paddingTop: 'clamp(7rem, 12vw, 10rem)',
              paddingBottom: 'clamp(3rem, 6vw, 5rem)',
            }}
          >
            <div style={{
              position: 'absolute', top: '-10%', right: '-5%',
              width: '500px', height: '500px', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(26,86,200,0.16) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <div style={{
              position: 'absolute', bottom: '-10%', left: '-5%',
              width: '350px', height: '350px', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(232,35,26,0.12) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            <div className="container-site" style={{ position: 'relative' }}>
              <div className="max-w-3xl mx-auto text-center">
                <span
                  className="type-label mb-5 block"
                  style={{ color: '#A8A6B8' }}
                  {...cmsField('blog', 'hero', 'eyebrow', 'text', 'Eyebrow')}
                >
                  {v['hero.eyebrow'] || 'Perspectives'}
                </span>
                <h1 className="type-hero mb-6" style={{ color: '#F0EFFF' }}>
                  <span {...cmsField('blog', 'hero', 'heading_prefix', 'text', 'Heading — Line 1')}>
                    {v['hero.heading_prefix'] || 'Notes on craft'}
                  </span>
                  <br />
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                    {...cmsField('blog', 'hero', 'heading_accent', 'text', 'Heading — Line 2')}
                  >
                    {v['hero.heading_accent'] || '& practice.'}
                  </span>
                </h1>
                <p
                  className="type-lead max-w-2xl mx-auto"
                  style={{ color: '#A8A6B8' }}
                  {...cmsField('blog', 'hero', 'lead', 'textarea', 'Lead Paragraph')}
                >
                  {v['hero.lead'] ||
                    'Thinking out loud on design, development, and building digital products that actually perform.'}
                </p>
              </div>
            </div>
          </section>
        )

      case 'posts_list':
        return (
          <section
            key="posts_list"
            {...cmsSection('blog', 'posts_list', 'Articles Listing')}
            style={{
              backgroundColor: '#201f23',
              paddingTop: 'clamp(2.5rem, 4vw, 4rem)',
              paddingBottom: 'clamp(3.5rem, 7vw, 6.5rem)',
            }}
          >
            <div className="container-site">
              {posts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                  <p
                    style={{ color: '#8E8C9E', fontSize: '18px' }}
                    {...cmsField('blog', 'posts_list', 'empty_text', 'text', 'Empty State Text')}
                  >
                    {v['posts_list.empty_text'] || 'No posts yet. Check back soon.'}
                  </p>
                </div>
              ) : (
                <div>
                  {/* Featured post — full width */}
                  {featured && (
                    <div style={{ marginBottom: '4rem', paddingBottom: '4rem', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                      <Link href={`/blog/${featured.slug}`} className="group block">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                          <div>
                            <span
                              style={{
                                display: 'inline-block',
                                backgroundColor: `${categoryAccent(0)}22`,
                                color: categoryAccent(0),
                                fontSize: '12px',
                                fontWeight: 600,
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                padding: '0.25rem 0.625rem',
                                borderRadius: '4px',
                                marginBottom: '1.25rem',
                                border: `1px solid ${categoryAccent(0)}44`,
                              }}
                            >
                              {featured.category} · {featured.readTime} min read
                            </span>

                            <h2 className="type-sub-title mb-4" style={{ color: '#F0EFFF', transition: 'color 0.3s' }}>
                              {featured.title}
                            </h2>
                            <p className="type-body mb-6" style={{ color: '#A8A6B8' }}>
                              {featured.excerpt}
                            </p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                              <span style={{ color: '#8E8C9E', fontSize: '14px' }}>{featured.author}</span>
                              <span style={{ color: '#8E8C9E' }}>·</span>
                              <span style={{ color: '#8E8C9E', fontSize: '14px' }}>
                                {featured.publishedAt ? formatDateShort(featured.publishedAt) : ''}
                              </span>
                            </div>

                            <div style={{ marginTop: '2rem' }}>
                              <span
                                className="relative inline-flex items-center gap-2 text-sm font-semibold text-white overflow-hidden"
                                style={{ fontFamily: 'var(--font-figtree)' }}
                              >
                                <span className="absolute inset-0 rounded-xl" style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)' }} />
                                <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(90deg, #E8231A, #1A56C8)' }} />
                                <span
                                  className="relative px-5 py-2.5"
                                  {...cmsField('blog', 'posts_list', 'read_more_text', 'text', 'Featured Button Label')}
                                >
                                  {v['posts_list.read_more_text'] || 'Read article →'}
                                </span>
                              </span>
                            </div>
                          </div>

                          <div style={{ position: 'relative' }}>
                            {featured.coverImage ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={featured.coverImage}
                                alt={featured.title}
                                style={{
                                  width: '100%',
                                  aspectRatio: '16/10',
                                  objectFit: 'cover',
                                  borderRadius: '12px',
                                  border: '1px solid rgba(255,255,255,0.07)',
                                }}
                              />
                            ) : (
                              <div
                                style={{
                                  width: '100%',
                                  aspectRatio: '16/10',
                                  borderRadius: '12px',
                                  border: '1px solid rgba(255,255,255,0.07)',
                                  background: 'linear-gradient(135deg, rgba(26,86,200,0.18) 0%, rgba(232,35,26,0.18) 100%)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <span
                                  className="font-heading font-bold"
                                  style={{
                                    fontSize: '3rem',
                                    background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                    opacity: 0.5,
                                  }}
                                >
                                  BA
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </Link>
                    </div>
                  )}

                  {/* Remaining posts — 3-col grid */}
                  {rest.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {rest.map((post, i) => {
                        const accent = categoryAccent(i + 1)
                        return (
                          <Link
                            key={post.id}
                            href={`/blog/${post.slug}`}
                            className="group block overflow-hidden"
                            style={{
                              backgroundColor: '#252329',
                              border: '1px solid rgba(255,255,255,0.07)',
                              borderRadius: '12px',
                              textDecoration: 'none',
                              transition: 'border-color 0.3s ease',
                            }}
                          >
                            {post.coverImage && (
                              <div style={{ aspectRatio: '16/9', overflow: 'hidden', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={post.coverImage}
                                  alt={post.title}
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                              </div>
                            )}
                            <div style={{ padding: '1.75rem' }}>
                              <span
                                style={{
                                  display: 'inline-block',
                                  backgroundColor: `${accent}22`,
                                  color: accent,
                                  fontSize: '12px',
                                  fontWeight: 600,
                                  letterSpacing: '0.08em',
                                  textTransform: 'uppercase',
                                  padding: '0.2rem 0.5rem',
                                  borderRadius: '4px',
                                  marginBottom: '1rem',
                                  border: `1px solid ${accent}44`,
                                }}
                              >
                                {post.category} · {post.readTime} min
                              </span>

                              <h3 className="type-card-title mb-3" style={{ color: '#F0EFFF', transition: 'color 0.25s' }}>
                                {post.title}
                              </h3>

                              <p
                                className="type-body-sm mb-5"
                                style={{
                                  color: '#A8A6B8',
                                  display: '-webkit-box',
                                  WebkitLineClamp: 3,
                                  WebkitBoxOrient: 'vertical',
                                  overflow: 'hidden',
                                }}
                              >
                                {post.excerpt}
                              </p>

                              <span style={{ color: '#8E8C9E', fontSize: '14px', transition: 'color 0.25s' }}>
                                {post.publishedAt ? formatDateShort(post.publishedAt) : ''}
                              </span>
                            </div>
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        )

      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <main style={{ backgroundColor: '#1a191c' }}>
        {cmsState.visibleSectionIds.map((id) => renderSection(id))}
      </main>
      <Footer />
    </>
  )
}
