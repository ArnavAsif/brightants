import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/admin-api'
import { getGa4AnalyticsReport } from '@/lib/ga4-analytics'
import type { AnalyticsPayload } from '@/types/analytics'
import AnalyticsDashboardClient from '@/components/admin/analytics/AnalyticsDashboardClient'

export const metadata: Metadata = {
  title: 'Website Analytics',
}

export const dynamic = 'force-dynamic'

export default async function AdminAnalyticsPage() {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  let initialData: AnalyticsPayload | null = null
  let initialError: string | null = null

  try {
    initialData = await getGa4AnalyticsReport({ preset: '30d' })
  } catch (error) {
    console.error('[brightants] Initial GA4 analytics load error:', error)
    initialError =
      error instanceof Error
        ? error.message
        : 'Unable to load Google Analytics report.'
  }

  return (
    <AnalyticsDashboardClient
      initialData={initialData}
      initialError={initialError}
    />
  )
}
