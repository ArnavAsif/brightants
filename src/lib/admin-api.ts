import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { z } from 'zod'
import { authOptions } from '@/lib/auth'

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function isValidUuid(id: string): boolean {
  return UUID_REGEX.test(id)
}

export const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, max-age=0',
} as const

export function adminJson<T>(data: T, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE_HEADERS })
}

export function adminError(error: string, status = 400, details?: unknown) {
  const payload: Record<string, unknown> = { success: false, error }
  if (details !== undefined) payload.details = details
  return NextResponse.json(payload, { status, headers: NO_STORE_HEADERS })
}

export async function getAdminSession() {
  const session = await getServerSession(authOptions)
  if (!session?.user) return null
  const role = (session.user as { role?: string }).role
  if (role !== 'admin') return null
  return session
}

export async function requireAdminSession() {
  const session = await getAdminSession()
  if (!session) {
    return {
      session: null,
      response: adminError('Unauthorized', 401),
    }
  }
  return { session, response: null }
}

export function isSafeHttpOrRelativeUrl(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed) return true
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.startsWith('/\\')) {
    return true
  }
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export const optionalSafeUrlSchema = z
  .string()
  .trim()
  .max(2048)
  .refine(isSafeHttpOrRelativeUrl, 'URL must start with https://, http://, or /')
  .nullable()
  .optional()
  .transform((v) => (v && v.length > 0 ? v : null))

export const safeUrlArraySchema = z
  .array(
    z
      .string()
      .trim()
      .min(1)
      .max(2048)
      .refine(isSafeHttpOrRelativeUrl, 'URL must start with https://, http://, or /')
  )
  .max(20)

export const ALLOWED_CMS_PAGES = [
  'home',
  'about',
  'services',
  'service-graphics-design',
  'service-digital-media-design',
  'service-ui-and-ux',
  'service-web-design',
  'service-wordpress',
  'work',
  'pricing',
  'blog',
  'contact',
  'global',
] as const
export type AllowedCmsPage = (typeof ALLOWED_CMS_PAGES)[number]

export function isAllowedCmsPage(page: string): page is AllowedCmsPage {
  return (ALLOWED_CMS_PAGES as readonly string[]).includes(page)
}

export const ALLOWED_SETTING_KEYS = new Set([
  'site_name',
  'site_email',
  'site_phone',
  'site_address',
  'hero_headline',
  'hero_subline',
  'seo_title',
  'seo_description',
  'twitter_handle',
  'linkedin_url',
])

export function isDuplicateKeyError(error: unknown): boolean {
  const code = (error as { code?: string })?.code
  const msg = error instanceof Error ? error.message.toLowerCase() : ''
  return (
    code === '23505' ||
    msg.includes('duplicate key') ||
    msg.includes('unique constraint')
  )
}
