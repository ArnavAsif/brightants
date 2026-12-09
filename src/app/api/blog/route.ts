import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import {
  createBlogPost,
  getAllBlogPosts,
  getBlogPostBySlug,
  getPublishedBlogPosts,
} from '@/lib/db'
import {
  adminError,
  adminJson,
  getAdminSession,
  isDuplicateKeyError,
  optionalSafeUrlSchema,
  requireAdminSession,
} from '@/lib/admin-api'
import { slugify } from '@/lib/utils'
import { sanitizeBlogHtml } from '@/lib/sanitize'

export const dynamic = 'force-dynamic'

const postSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(300),
  slug: z.string().trim().max(200).optional(),
  excerpt: z.string().trim().max(500).optional().default(''),
  content: z.string().min(1, 'Content is required'),
  coverImage: optionalSafeUrlSchema,
  category: z.string().trim().min(1).max(80).default('Insights'),
  published: z.boolean().default(false),
  seoTitle: z.string().trim().max(200).nullable().optional(),
  seoDesc: z.string().trim().max(500).nullable().optional(),
  author: z.string().trim().min(1).max(120).default('BrightAnts Team'),
  readTime: z.coerce.number().int().min(1).max(120).default(5),
  publishedAt: z.string().nullable().optional(),
})

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const includeDrafts = searchParams.get('all') === 'true'

    if (includeDrafts) {
      const session = await getAdminSession()
      if (!session) {
        return adminError('Unauthorized', 401)
      }
      const posts = await getAllBlogPosts()
      return adminJson({ success: true, data: posts })
    }

    const posts = await getPublishedBlogPosts()
    return NextResponse.json({ success: true, data: posts })
  } catch (error) {
    console.error('Blog GET error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch posts' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  const { response } = await requireAdminSession()
  if (response) return response

  try {
    const body = await req.json()
    const data = postSchema.parse(body)

    const baseSlug = slugify(data.slug || data.title) || `post-${Date.now()}`
    const existing = await getBlogPostBySlug(baseSlug)
    const finalSlug = existing ? `${baseSlug}-${Date.now()}` : baseSlug

    const post = await createBlogPost({
      title: data.title,
      slug: finalSlug,
      excerpt: data.excerpt,
      content: sanitizeBlogHtml(data.content),
      coverImage: data.coverImage ?? null,
      category: data.category,
      published: data.published,
      seoTitle: data.seoTitle || null,
      seoDesc: data.seoDesc || null,
      author: data.author,
      readTime: data.readTime,
      publishedAt:
        data.publishedAt ?? (data.published ? new Date().toISOString() : null),
    })

    revalidatePath('/blog')
    revalidatePath(`/blog/${post.slug}`)
    revalidatePath('/admin')
    revalidatePath('/admin/blog')

    return adminJson({ success: true, data: post }, 201)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return adminError(
        error.issues[0]?.message || 'Invalid post data',
        400,
        error.issues
      )
    }
    if (isDuplicateKeyError(error)) {
      return adminError('A post with that slug already exists', 409)
    }
    console.error('Blog POST error:', error)
    return adminError('Failed to create post', 500)
  }
}
