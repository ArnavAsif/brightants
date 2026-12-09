import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import {
  deletePortfolioItem,
  getPortfolioItemById,
  updatePortfolioItem,
} from '@/lib/db'
import {
  adminError,
  adminJson,
  getAdminSession,
  isDuplicateKeyError,
  isValidUuid,
  optionalSafeUrlSchema,
  requireAdminSession,
  safeUrlArraySchema,
} from '@/lib/admin-api'
import { slugify } from '@/lib/utils'

interface Context {
  params: Promise<{ id: string }>
}

const portfolioPatchSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  slug: z.string().trim().min(1).max(200).optional(),
  client: z.string().trim().min(1).max(200).optional(),
  category: z.string().trim().min(1).max(120).optional(),
  description: z.string().trim().min(1).max(2000).optional(),
  challenge: z.string().trim().max(4000).nullable().optional(),
  solution: z.string().trim().max(4000).nullable().optional(),
  tags: z.array(z.string().trim().min(1).max(60)).max(20).optional(),
  coverImage: optionalSafeUrlSchema,
  images: safeUrlArraySchema.optional(),
  link: optionalSafeUrlSchema,
  featured: z.boolean().optional(),
  order: z.coerce.number().int().min(0).max(9999).optional(),
  published: z.boolean().optional(),
})

export async function GET(_req: NextRequest, { params }: Context) {
  const { id } = await params
  if (!isValidUuid(id)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  try {
    const [item, session] = await Promise.all([
      getPortfolioItemById(id),
      getAdminSession(),
    ])

    if (!item || (!item.published && !session)) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    return session ? adminJson(item) : NextResponse.json(item)
  } catch (error) {
    console.error('Portfolio GET[id] error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch portfolio item' },
      { status: 500 }
    )
  }
}

export async function PATCH(req: NextRequest, { params }: Context) {
  const { response } = await requireAdminSession()
  if (response) return response

  const { id } = await params
  if (!isValidUuid(id)) {
    return adminError('Portfolio item not found', 404)
  }

  try {
    const body = await req.json()
    const data = portfolioPatchSchema.parse(body)

    const existing = await getPortfolioItemById(id)
    if (!existing) {
      return adminError('Portfolio item not found', 404)
    }

    const cleanSlug = data.slug !== undefined ? slugify(data.slug) : undefined
    if (data.slug !== undefined && !cleanSlug) {
      return adminError('A valid URL slug is required', 400)
    }

    const item = await updatePortfolioItem(id, {
      ...data,
      slug: cleanSlug,
    })

    if (!item) {
      return adminError('Portfolio item not found', 404)
    }

    revalidatePath('/')
    revalidatePath('/work')
    revalidatePath(`/work/${existing.slug}`)
    revalidatePath(`/work/${item.slug}`)
    revalidatePath('/services')
    revalidatePath('/services/[slug]', 'page')
    revalidatePath('/admin')
    revalidatePath('/admin/portfolio')

    return adminJson({ success: true, data: item })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return adminError(
        error.issues[0]?.message || 'Invalid portfolio data',
        400,
        error.issues
      )
    }
    if (isDuplicateKeyError(error)) {
      return adminError('Another portfolio item already uses that slug', 409)
    }
    console.error('Portfolio PATCH error:', error)
    return adminError('Failed to update portfolio item', 500)
  }
}

export async function DELETE(_req: NextRequest, { params }: Context) {
  const { response } = await requireAdminSession()
  if (response) return response

  const { id } = await params
  if (!isValidUuid(id)) {
    return adminError('Portfolio item not found', 404)
  }

  try {
    const existing = await getPortfolioItemById(id)
    if (!existing) {
      return adminError('Portfolio item not found', 404)
    }

    await deletePortfolioItem(id)

    revalidatePath('/')
    revalidatePath('/work')
    revalidatePath(`/work/${existing.slug}`)
    revalidatePath('/services')
    revalidatePath('/services/[slug]', 'page')
    revalidatePath('/admin')
    revalidatePath('/admin/portfolio')

    return adminJson({ success: true })
  } catch (error) {
    console.error('Portfolio DELETE error:', error)
    return adminError('Failed to delete portfolio item', 500)
  }
}
