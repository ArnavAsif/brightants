import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { createPortfolioItem, getPortfolioItems } from '@/lib/db'
import {
  adminError,
  adminJson,
  getAdminSession,
  isDuplicateKeyError,
  optionalSafeUrlSchema,
  requireAdminSession,
  safeUrlArraySchema,
} from '@/lib/admin-api'
import { slugify } from '@/lib/utils'

export const dynamic = 'force-dynamic'

const portfolioCreateSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200),
  slug: z.string().trim().min(1, 'Slug is required').max(200),
  client: z.string().trim().min(1, 'Client is required').max(200),
  category: z.string().trim().min(1, 'Category is required').max(120),
  description: z.string().trim().min(1, 'Description is required').max(2000),
  challenge: z.string().trim().max(4000).nullable().optional(),
  solution: z.string().trim().max(4000).nullable().optional(),
  tags: z.array(z.string().trim().min(1).max(60)).max(20).optional().default([]),
  coverImage: optionalSafeUrlSchema,
  images: safeUrlArraySchema.optional().default([]),
  link: optionalSafeUrlSchema,
  featured: z.boolean().optional().default(false),
  order: z.coerce.number().int().min(0).max(9999).optional().default(0),
  published: z.boolean().optional().default(true),
})

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const featured = searchParams.get('featured')
  const category = searchParams.get('category')
  const includeDrafts = searchParams.get('all') === 'true'

  try {
    if (includeDrafts) {
      const session = await getAdminSession()
      if (!session) {
        return adminError('Unauthorized', 401)
      }
      const items = await getPortfolioItems({
        publishedOnly: false,
        featuredOnly: featured === 'true',
        category: category || undefined,
      })
      return adminJson({ success: true, data: items })
    }

    const items = await getPortfolioItems({
      publishedOnly: true,
      featuredOnly: featured === 'true',
      category: category || undefined,
    })

    return NextResponse.json(items)
  } catch (error) {
    console.error('Portfolio GET error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch portfolio items' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  const { response } = await requireAdminSession()
  if (response) return response

  try {
    const body = await req.json()
    const data = portfolioCreateSchema.parse(body)
    const cleanSlug = slugify(data.slug || data.title)

    if (!cleanSlug) {
      return adminError('A valid URL slug is required', 400)
    }

    const item = await createPortfolioItem({
      slug: cleanSlug,
      title: data.title,
      client: data.client,
      category: data.category,
      description: data.description,
      challenge: data.challenge || null,
      solution: data.solution || null,
      tags: data.tags,
      coverImage: data.coverImage ?? null,
      images: data.images,
      link: data.link ?? null,
      featured: data.featured,
      order: data.order,
      published: data.published,
    })

    revalidatePath('/')
    revalidatePath('/work')
    revalidatePath(`/work/${item.slug}`)
    revalidatePath('/services')
    revalidatePath('/services/[slug]', 'page')
    revalidatePath('/admin')
    revalidatePath('/admin/portfolio')

    return adminJson({ success: true, data: item }, 201)
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return adminError(
        error.issues[0]?.message || 'Invalid portfolio data',
        400,
        error.issues
      )
    }
    if (isDuplicateKeyError(error)) {
      return adminError('A portfolio item with that slug already exists', 409)
    }
    console.error('Portfolio POST error:', error)
    return adminError('Failed to create portfolio item', 500)
  }
}
