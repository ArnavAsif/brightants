import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { getPublishedBlogPosts } from '@/lib/db'
import { formatDateShort } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Insights on design, development, CRO, and building better digital products from the BrightAnts team.',
}

export const revalidate = 60

async function getPosts() {
  return getPublishedBlogPosts()
}

// Alternate category badge colour between blue and red
function categoryAccent(index: number): string {
  return index % 2 === 0 ? '#1A56C8' : '#E8231A'
}

export default async function BlogPage() {
  const posts = await getPosts()
  const [featured, ...rest] = posts

  return (
    <>
      <Header />
      <main style={{ backgroundColor: '#1a191c' }}>

        {/* Hero */}
        <section className="section" style={{ backgroundColor: '#1a191c', position: 'relative', overflow: 'hidden', paddingTop: 'clamp(6.5rem, 11vw, 10rem)' }}>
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
            <span className="type-label mb-6 block" style={{ color: '#A8A6B8' }}>Perspectives</span>
            <h1
              className="font-heading font-bold mb-8"
              style={{ fontSize: 'clamp(2.75rem, 7vw, 6rem)', lineHeight: 0.95, letterSpacing: '-0.03em', color: '#F0EFFF' }}
            >
              Notes on craft
              <br />
              <span style={{
                background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>&amp; practice.</span>
            </h1>
            <p style={{ color: '#A8A6B8', fontSize: '1.125rem', lineHeight: 1.7, maxWidth: '36rem' }}>
              Thinking out loud on design, development, and building digital products that actually perform.
            </p>
          </div>
        </section>

        {/* Posts */}
        <section className="section" style={{ backgroundColor: '#201f23' }}>
          <div className="container-site">
            {posts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                <p style={{ color: '#6A6878', fontSize: '1.0625rem' }}>No posts yet. Check back soon.</p>
              </div>
            ) : (
              <div>
                {/* Featured post — full width */}
                {featured && (
                  <div style={{ marginBottom: '4rem', paddingBottom: '4rem', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                    <Link href={`/blog/${featured.slug}`} className="group block">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        {/* Text */}
                        <div>
                          <span
                            style={{
                              display: 'inline-block',
                              backgroundColor: `${categoryAccent(0)}22`,
                              color: categoryAccent(0),
                              fontSize: '0.6875rem',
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

                          <h2
                            className="font-heading font-bold mb-4"
                            style={{
                              fontSize: 'clamp(1.75rem, 3.5vw, 3rem)',
                              lineHeight: 1.1,
                              letterSpacing: '-0.025em',
                              color: '#F0EFFF',
                              transition: 'color 0.3s',
                            }}
                          >
                            {featured.title}
                          </h2>
                          <p style={{ color: '#A8A6B8', lineHeight: 1.75, marginBottom: '1.5rem', fontSize: '1rem' }}>
                            {featured.excerpt}
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <span style={{ color: '#6A6878', fontSize: '0.8125rem' }}>{featured.author}</span>
                            <span style={{ color: '#6A6878' }}>·</span>
                            <span style={{ color: '#6A6878', fontSize: '0.8125rem' }}>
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
                              <span className="relative px-5 py-2.5">Read article →</span>
                            </span>
                          </div>
                        </div>

                        {/* Visual */}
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
                              fontSize: '0.6875rem',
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

                          <h3
                            className="font-heading font-semibold mb-3"
                            style={{
                              fontSize: '1.125rem',
                              lineHeight: 1.3,
                              letterSpacing: '-0.015em',
                              color: '#F0EFFF',
                              transition: 'color 0.25s',
                            }}
                          >
                            {post.title}
                          </h3>

                          <p
                            style={{
                              color: '#A8A6B8',
                              fontSize: '0.9rem',
                              lineHeight: 1.7,
                              marginBottom: '1.25rem',
                              display: '-webkit-box',
                              WebkitLineClamp: 3,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }}
                          >
                            {post.excerpt}
                          </p>

                          <span style={{ color: '#6A6878', fontSize: '0.8125rem', transition: 'color 0.25s' }}>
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
      </main>
      <Footer />
    </>
  )
}
