import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import BottomCtaSection from '@/components/shared/BottomCtaSection'
import { BlogTableOfContents, MobileBlogToc } from '@/components/blog/BlogTableOfContents'
import {
  getBlogPostBySlug,
  getPublishedBlogSlugs,
  getRelatedBlogPosts,
} from '@/lib/db'
import { formatDate } from '@/lib/utils'
import { prepareBlogContentWithToc } from '@/lib/sanitize'

export const revalidate = 60

interface Props {
  params: Promise<{ slug: string }>
}

async function getPost(slug: string) {
  return getBlogPostBySlug(slug, { publishedOnly: true })
}

async function getRelatedPosts(category: string, currentSlug: string) {
  return getRelatedBlogPosts(category, currentSlug, 2)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  return {
    title: post.seoTitle || post.title,
    description: post.seoDesc || post.excerpt,
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDesc || post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt?.toISOString(),
      ...(post.coverImage ? { images: [{ url: post.coverImage }] } : {}),
    },
  }
}

export async function generateStaticParams() {
  const slugs = await getPublishedBlogSlugs()
  return slugs.map((slug) => ({ slug }))
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const related = await getRelatedPosts(post.category, post.slug)
  const { html: articleHtml, headings } = prepareBlogContentWithToc(post.content)
  const hasToc = headings.length > 0

  return (
    <>
      <Header />
      <main className="bg-base">

        {/* Hero — full-bleed cover image backdrop (matching single work page) */}
        <section
          className="relative min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] flex flex-col justify-end overflow-hidden bg-card border-b border-white/[0.07]"
          style={{ paddingTop: 'clamp(6.5rem, 11vw, 8.5rem)' }}
        >
          {/* Background cover image or subtle brand ambient backdrop */}
          <div className="absolute inset-0">
            {post.coverImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#1a191c] relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-16 w-[520px] h-[520px] rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(26,86,200,0.22) 0%, transparent 70%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -left-16 w-[440px] h-[440px] rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(232,35,26,0.16) 0%, transparent 70%)',
                  }}
                />
              </div>
            )}
          </div>

          {/* Cinematic gradient scrim for crisp text readability over any cover image */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1a191c] via-[#1a191c]/75 to-[#1a191c]/35"
          />

          <div className="container-site relative z-10 pb-10 sm:pb-14">
            <div className="max-w-4xl mx-auto">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#D4D2E0] hover:text-white transition-colors mb-6 px-3.5 py-1.5 rounded-full bg-white/[0.07] border border-white/[0.12] backdrop-blur-md"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                </svg>
                All articles
              </Link>

              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#8AAFF0] bg-[#1A56C8]/15 border border-[#1A56C8]/35 px-3 py-1 rounded-full backdrop-blur-sm">
                  {post.category}
                </span>
                <span className="text-xs font-medium text-[#C8C6D6]">
                  {post.readTime} min read
                </span>
              </div>

              <h1 className="type-section-title text-white mb-5">
                {post.title}
              </h1>

              <p className="text-base sm:text-lg text-white leading-relaxed mb-7 max-w-3xl">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-sm text-[#B8B6C8]">
                <span className="font-semibold text-white">{post.author}</span>
                {post.publishedAt && (
                  <>
                    <span className="text-white/30">·</span>
                    <time>{formatDate(post.publishedAt)}</time>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Article body + sticky "On this page" TOC */}
        <section
          className="bg-surface"
          style={{
            paddingTop: 'clamp(2.5rem, 5vw, 4.5rem)',
            paddingBottom: 'clamp(3.5rem, 7vw, 6rem)',
          }}
        >
          <div className="container-site">
            {hasToc ? (
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Desktop Sticky Left TOC */}
                <aside className="hidden lg:block lg:col-span-3 pt-2">
                  <BlogTableOfContents headings={headings} />
                </aside>

                {/* Main Article Column */}
                <div className="lg:col-span-9">
                  <MobileBlogToc headings={headings} />
                  <article className="rounded-2xl bg-[#1a191c] border border-white/[0.07] px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14 shadow-[0_24px_64px_rgba(0,0,0,0.3)]">
                    <div
                      className="prose-brightants"
                      dangerouslySetInnerHTML={{ __html: articleHtml }}
                    />
                  </article>
                </div>
              </div>
            ) : (
              <article className="max-w-4xl mx-auto rounded-2xl bg-[#1a191c] border border-white/[0.07] px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14 shadow-[0_24px_64px_rgba(0,0,0,0.3)]">
                <div
                  className="prose-brightants"
                  dangerouslySetInnerHTML={{ __html: articleHtml }}
                />
              </article>
            )}
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="section-sm bg-base border-t border-white/[0.07]">
            <div className="container-site">
              <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                  <h2 className="font-heading font-semibold text-xl text-text">Related reading</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {related.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/blog/${rel.slug}`}
                      className="group block bg-card rounded-xl overflow-hidden border border-white/[0.07] hover:border-[#1A56C8]/30 transition-all duration-300"
                    >
                      {rel.coverImage && (
                        <div className="aspect-[16/9] overflow-hidden border-b border-white/[0.06]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={rel.coverImage}
                            alt={rel.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="p-6 sm:p-7">
                        <span className="type-label text-[#8AAFF0] mb-3 block">{rel.category}</span>
                        <h3 className="font-heading font-semibold text-lg text-text mb-3 group-hover:text-[#8AAFF0] transition-colors duration-300 leading-tight">
                          {rel.title}
                        </h3>
                        <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">{rel.excerpt}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <BottomCtaSection
          seamlessTop={related.length > 0}
          heading="Want to work with us?"
          subtitle="Have a design or development brief in mind? Let's turn your ideas into production-ready work."
          buttonText="Start a project →"
          buttonHref="/contact"
        />
      </main>
      <Footer />
    </>
  )
}
