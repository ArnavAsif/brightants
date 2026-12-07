import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getBlogPostById } from '@/lib/db'
import BlogPostForm from '../BlogPostForm'

export const metadata: Metadata = { title: 'Edit Blog Post' }
export const dynamic = 'force-dynamic'

export default async function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const post = await getBlogPostById(id)
  if (!post) notFound()

  return (
    <BlogPostForm
      initialData={{
        id: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage ?? '',
        category: post.category,
        published: post.published,
        seoTitle: post.seoTitle ?? '',
        seoDesc: post.seoDesc ?? '',
        author: post.author,
        readTime: post.readTime,
        publishedAt: post.publishedAt ? post.publishedAt.toISOString() : null,
      }}
    />
  )
}
