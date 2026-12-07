import type { Metadata } from 'next'
import { getSiteSettings } from '@/lib/db'
import SettingsClient from './SettingsClient'

export const metadata: Metadata = { title: 'Site Settings' }
export const dynamic = 'force-dynamic'

export default async function SettingsPage() {
  const rows = await getSiteSettings()
  const initialSettings: Record<string, string> = {}
  for (const row of rows) {
    initialSettings[row.key] = row.value
  }

  return <SettingsClient initialSettings={initialSettings} />
}
