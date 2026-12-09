import { NextRequest } from 'next/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { getSiteSettings, upsertSiteSettings } from '@/lib/db'
import {
  ALLOWED_SETTING_KEYS,
  adminError,
  adminJson,
  isSafeHttpOrRelativeUrl,
  requireAdminSession,
} from '@/lib/admin-api'

export const dynamic = 'force-dynamic'

const putSchema = z.object({
  settings: z.record(z.string().min(1).max(80), z.string().max(2000)),
})

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function GET() {
  const { response } = await requireAdminSession()
  if (response) return response

  try {
    const settings = await getSiteSettings()
    return adminJson({ success: true, data: settings })
  } catch (error) {
    console.error('Settings GET error:', error)
    return adminError('Failed to fetch settings', 500)
  }
}

export async function PUT(req: NextRequest) {
  const { response } = await requireAdminSession()
  if (response) return response

  try {
    const body = await req.json()
    const { settings } = putSchema.parse(body)

    const filtered: Record<string, string> = {}
    for (const [key, value] of Object.entries(settings)) {
      if (!ALLOWED_SETTING_KEYS.has(key)) continue
      const trimmed = value.trim()
      if (key === 'site_email' && trimmed && !EMAIL_REGEX.test(trimmed)) {
        return adminError('Contact email must be a valid email address', 400)
      }
      if (key === 'linkedin_url' && trimmed && !isSafeHttpOrRelativeUrl(trimmed)) {
        return adminError('LinkedIn URL must start with https:// or http://', 400)
      }
      filtered[key] = trimmed
    }

    await upsertSiteSettings(filtered)
    revalidatePath('/', 'layout')
    revalidatePath('/contact')
    revalidatePath('/admin/settings')

    return adminJson({ success: true, updated: Object.keys(filtered).length })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return adminError('Invalid settings payload', 400, error.issues)
    }
    console.error('Settings PUT error:', error)
    return adminError('Failed to update settings', 500)
  }
}
