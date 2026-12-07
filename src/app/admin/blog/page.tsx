import type { Metadata } from 'next'
import { getAllBlogPosts } from '@/lib/db'
import BlogListClient, { type SerializedBlogPost } from './BlogListClient'

export const metadata: Metadata = { title: 'Blog Posts' }
export const dynamic = 'force-dynamic'

export default async function AdminBlogPage() {
  const posts = await getAllBlogPosts()

  const serialized: SerializedBlogPost[] = posts.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    published: post.published,
    author: post.author,
    readTime: post.readTime,
    coverImage: post.coverImage,
    updatedAt: post.updatedAt.toISOString(),
    publishedAt: post.publishedAt ? post.publishedAt.toISOString() : null,
  }))

  return <BlogListClient initialPosts={serialized} />
}
