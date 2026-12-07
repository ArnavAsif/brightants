import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const PLACEHOLDER_HOST = 'your-project-ref.supabase.co'

function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || ''
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    ''

  return { url: url.trim(), key: key.trim() }
}

export function isSupabaseConfigured(): boolean {
  const { url, key } = getSupabaseEnv()
  if (!url || !key) return false
  if (!/^https?:\/\//i.test(url)) return false
  if (url.includes(PLACEHOLDER_HOST)) return false
  if (key.startsWith('your-supabase-')) return false
  return true
}

const globalForSupabase = globalThis as unknown as {
  supabaseAdmin?: SupabaseClient
  supabaseWarned?: boolean
}

export function warnSupabaseUnconfigured(context?: string) {
  if (globalForSupabase.supabaseWarned) return
  globalForSupabase.supabaseWarned = true
  const suffix = context ? ` (${context})` : ''
  console.warn(
    `[brightants] Supabase is not configured${suffix}. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.`
  )
}

export function getSupabaseAdmin(): SupabaseClient {
  if (!isSupabaseConfigured()) {
    throw new Error(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.'
    )
  }

  if (!globalForSupabase.supabaseAdmin) {
    const { url, key } = getSupabaseEnv()
    globalForSupabase.supabaseAdmin = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  }

  return globalForSupabase.supabaseAdmin
}
