import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { deleteBlogPost, getBlogPostById, updateBlogPost } from '@/lib/db'
import {
  adminError,
  adminJson,
  getAdminSession,
  isDuplicateKeyError,
  isValidUuid,
  optionalSafeUrlSchema,
  requireAdminSession,
} from '@/lib/admin-api'
import { slugify } from '@/lib/utils'
import { sanitizeBlogHtml } from '@/lib/sanitize'

const patchSchema = z.object({
  title: z.string().trim().min(1).max(300).optional(),
  slug: z.string().trim().min(1).max(200).optional(),
  excerpt: z.string().trim().max(500).optional(),
  content: z.string().min(1).optional(),
  coverImage: optionalSafeUrlSchema,
  category: z.string().trim().min(1).max(80).optional(),
  published: z.boolean().optional(),
  seoTitle: z.string().trim().max(200).nullable().optional(),
  seoDesc: z.string().trim().max(500).nullable().optional(),
  author: z.string().trim().min(1).max(120).optional(),
  readTime: z.coerce.number().int().min(1).max(120).optional(),
  publishedAt: z.string().nullable().optional(),
})

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  if (!isValidUuid(id)) {
    return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 })
  }

  try {
    const [post, session] = await Promise.all([
      getBlogPostById(id),
      getAdminSession(),
    ])

    if (!post || (!post.published && !session)) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 })
    }

    return session
      ? adminJson({ success: true, data: post })
      : NextResponse.json({ success: true, data: post })
  } catch (error) {
    console.error('Blog GET[id] error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch post' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdminSession()
  if (response) return response

  const { id } = await params
  if (!isValidUuid(id)) {
    return adminError('Post not found', 404)
  }

  try {
    const body = await req.json()
    const data = patchSchema.parse(body)

    const existing = await getBlogPostById(id)
    if (!existing) {
      return adminError('Post not found', 404)
    }

    const normalizedSlug = data.slug !== undefined ? slugify(data.slug) : undefined
    if (data.slug !== undefined && !normalizedSlug) {
      return adminError('A valid URL slug is required', 400)
    }
    const nextPublishedAt =
      data.publishedAt !== undefined
        ? data.publishedAt
        : data.published === true && !existing.publishedAt
          ? new Date().toISOString()
          : undefined

    const updated = await updateBlogPost(id, {
      ...data,
      content: data.content !== undefined ? sanitizeBlogHtml(data.content) : undefined,
      slug: normalizedSlug,
      seoTitle: data.seoTitle === '' ? null : data.seoTitle,
      seoDesc: data.seoDesc === '' ? null : data.seoDesc,
      publishedAt: nextPublishedAt,
    })

    if (!updated) {
      return adminError('Post not found', 404)
    }

    revalidatePath('/blog')
    revalidatePath(`/blog/${existing.slug}`)
    revalidatePath(`/blog/${updated.slug}`)
    revalidatePath('/admin')
    revalidatePath('/admin/blog')

    return adminJson({ success: true, data: updated })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return adminError(
        error.issues[0]?.message || 'Invalid post data',
        400,
        error.issues
      )
    }
    if (isDuplicateKeyError(error)) {
      return adminError('Another post already uses that slug', 409)
    }
    console.error('Blog PATCH error:', error)
    return adminError('Failed to update post', 500)
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdminSession()
  if (response) return response

  const { id } = await params
  if (!isValidUuid(id)) {
    return adminError('Post not found', 404)
  }

  try {
    const existing = await getBlogPostById(id)
    if (!existing) {
      return adminError('Post not found', 404)
    }

    await deleteBlogPost(id)

    revalidatePath('/blog')
    revalidatePath(`/blog/${existing.slug}`)
    revalidatePath('/admin')
    revalidatePath('/admin/blog')

    return adminJson({ success: true })
  } catch (error) {
    console.error('Blog DELETE error:', error)
    return adminError('Failed to delete post', 500)
  }
}
