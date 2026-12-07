import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import {
  getBlogPostBySlug,
  getPublishedBlogSlugs,
  getRelatedBlogPosts,
} from '@/lib/db'
import { formatDate } from '@/lib/utils'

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

  return (
    <>
      <Header />
      <main>

        {/* Back */}
        <div className="border-b border-white/[0.07] bg-base" style={{ paddingTop: '5.5rem' }}>
          <div className="container-site py-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              All articles
            </Link>
          </div>
        </div>

        {/* Article header */}
        <section className="section bg-base border-b border-white/[0.07]">
          <div className="container-site">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs font-medium uppercase tracking-widest text-[#8AAFF0] border border-[#1A56C8]/20 px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-xs text-text-muted">{post.readTime} min read</span>
              </div>
              <h1
                className="font-heading font-bold text-text mb-6"
                style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.1, letterSpacing: '-0.025em' }}
              >
                {post.title}
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-text-muted">
                <span className="font-medium text-text">{post.author}</span>
                <span>·</span>
                <time>{post.publishedAt ? formatDate(post.publishedAt) : ''}</time>
              </div>
            </div>
            {post.coverImage && (
              <div className="mt-10 max-w-4xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full max-h-[520px] object-cover rounded-xl border border-white/[0.08]"
                />
              </div>
            )}
          </div>
        </section>

        {/* Article body */}
        <section className="section bg-surface">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7 lg:col-start-3">
                <div
                  className="prose-brightants"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="section bg-base border-t border-white/[0.07]">
            <div className="container-site">
              <div className="mb-10">
                <h2 className="font-heading font-semibold text-xl text-text">Related reading</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="group block bg-card rounded-xl border border-white/[0.07] hover:border-[#1A56C8]/20 p-8 transition-all duration-300"
                  >
                    <span className="type-label text-[#8AAFF0] mb-3 block">{rel.category}</span>
                    <h3 className="font-heading font-semibold text-lg text-text mb-3 group-hover:text-[#8AAFF0] transition-colors duration-300 leading-tight">
                      {rel.title}
                    </h3>
                    <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">{rel.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="section bg-base border-t border-white/[0.07]">
          <div className="container-site flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <h2 className="font-heading font-bold text-text" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              Want to work with us?
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#1A56C8] text-base text-sm font-semibold px-7 py-3.5 rounded-md hover:bg-[#1A56C8]-dark transition-colors flex-shrink-0"
              style={{ color: '#1a191c' }}
            >
              Start a project →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
