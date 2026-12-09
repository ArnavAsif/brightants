'use client'

import { useCallback, useState } from 'react'
import Link from 'next/link'
import type {
  AnalyticsGranularity,
  AnalyticsPayload,
  AnalyticsPreset,
} from '@/types/analytics'
import {
  AdminButton,
  AdminCard,
  AdminPageHeader,
  AlertBanner,
  EmptyState,
  StatusBadge,
  adminInputClass,
} from '@/components/admin/ui'
import { cn } from '@/lib/utils'
import { DeviceDonutChart, TimeSeriesAreaChart } from './AnalyticsCharts'

const PRESETS: Array<{ id: AnalyticsPreset; label: string }> = [
  { id: 'today', label: 'Today' },
  { id: '7d', label: 'Last 7 Days' },
  { id: '30d', label: 'Last 30 Days' },
  { id: '90d', label: 'Last 90 Days' },
  { id: 'custom', label: 'Custom Range' },
]

function formatDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) return '0s'
  const mins = Math.floor(totalSeconds / 60)
  const secs = Math.round(totalSeconds % 60)
  if (mins === 0) return `${secs}s`
  return `${mins}m ${String(secs).padStart(2, '0')}s`
}

function formatUpdatedTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
    }).format(new Date(iso))
  } catch {
    return ''
  }
}

function DeltaBadge({
  value,
  invertGood = false,
}: {
  value: number | null
  invertGood?: boolean
}) {
  if (value === null) {
    return <span className="text-[11px] text-[#7A7888]">No prior period</span>
  }
  const isPositive = value > 0
  const isNeutral = value === 0
  const isGood = invertGood ? !isPositive : isPositive

  return (
    <span
      className={cn(
        'inline-flex items-center gap-0.5 text-[11px] font-medium px-1.5 py-0.5 rounded tabular-nums',
        isNeutral
          ? 'bg-white/[0.06] text-text-secondary'
          : isGood
            ? 'bg-emerald-500/15 text-emerald-300'
            : 'bg-red/15 text-red-pale'
      )}
    >
      {!isNeutral && <span aria-hidden="true">{isPositive ? '↑' : '↓'}</span>}
      {Math.abs(value)}%
    </span>
  )
}

function AnalyticsSkeleton() {
  return (
    <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Loading analytics">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-xl bg-surface border border-white/[0.08] p-5"
          >
            <div className="h-3 w-24 rounded bg-white/[0.08] mb-4" />
            <div className="h-7 w-20 rounded bg-white/[0.1] mb-2" />
            <div className="h-3 w-28 rounded bg-white/[0.06]" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 h-80 rounded-xl bg-surface border border-white/[0.08]" />
        <div className="lg:col-span-4 h-80 rounded-xl bg-surface border border-white/[0.08]" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-72 rounded-xl bg-surface border border-white/[0.08]" />
        <div className="h-72 rounded-xl bg-surface border border-white/[0.08]" />
      </div>
    </div>
  )
}

export default function AnalyticsDashboardClient({
  initialData,
  initialError,
}: {
  initialData: AnalyticsPayload | null
  initialError: string | null
}) {
  const [data, setData] = useState<AnalyticsPayload | null>(initialData)
  const [error, setError] = useState<string | null>(initialError)
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const initialRange =
    initialData && initialData.configured ? initialData.dateRange : null

  const [preset, setPreset] = useState<AnalyticsPreset>(
    initialRange?.preset ?? '30d'
  )
  const [granularity, setGranularity] = useState<AnalyticsGranularity>(
    initialRange?.granularity ?? 'daily'
  )
  const fallbackEnd = initialData?.fetchedAt
    ? initialData.fetchedAt.slice(0, 10)
    : ''
  const fallbackStart = fallbackEnd
    ? new Date(Date.parse(`${fallbackEnd}T00:00:00Z`) - 29 * 86_400_000)
        .toISOString()
        .slice(0, 10)
    : ''

  const [customStart, setCustomStart] = useState<string>(
    initialRange?.startDate ?? fallbackStart
  )
  const [customEnd, setCustomEnd] = useState<string>(
    initialRange?.endDate ?? fallbackEnd
  )
  const [customRangeError, setCustomRangeError] = useState<string | null>(null)

  const fetchReport = useCallback(
    async (opts: {
      nextPreset: AnalyticsPreset
      nextStart?: string
      nextEnd?: string
      nextGranularity?: AnalyticsGranularity
      forceRefresh?: boolean
    }) => {
      if (opts.forceRefresh) setRefreshing(true)
      else setLoading(true)
      setError(null)
      setCustomRangeError(null)

      try {
        const sp = new URLSearchParams()
        sp.set('preset', opts.nextPreset)
        if (opts.nextPreset === 'custom' && opts.nextStart && opts.nextEnd) {
          sp.set('startDate', opts.nextStart)
          sp.set('endDate', opts.nextEnd)
        }
        if (opts.nextGranularity) {
          sp.set('granularity', opts.nextGranularity)
        }
        if (opts.forceRefresh) {
          sp.set('refresh', '1')
        }

        const res = await fetch(`/api/admin/analytics?${sp.toString()}`, {
          cache: 'no-store',
        })
        const json = (await res.json().catch(() => ({}))) as {
          success?: boolean
          data?: AnalyticsPayload
          error?: string
        }

        if (!res.ok || !json.success || !json.data) {
          throw new Error(json.error || 'Failed to load analytics report.')
        }

        setData(json.data)
        if (json.data.configured) {
          setGranularity(json.data.dateRange.granularity)
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to reach Google Analytics API.'
        )
      } finally {
        setLoading(false)
        setRefreshing(false)
      }
    },
    []
  )

  const handlePresetSelect = (nextPreset: AnalyticsPreset) => {
    setPreset(nextPreset)
    setCustomRangeError(null)
    if (nextPreset === 'custom') return
    const autoGranularity: AnalyticsGranularity =
      nextPreset === '90d' ? 'weekly' : 'daily'
    setGranularity(autoGranularity)
    void fetchReport({ nextPreset, nextGranularity: autoGranularity })
  }

  const handleApplyCustomRange = (e: React.FormEvent) => {
    e.preventDefault()
    if (!customStart || !customEnd) {
      setCustomRangeError('Please select both start and end dates.')
      return
    }
    if (customStart > customEnd) {
      setCustomRangeError('Start date must be on or before end date.')
      return
    }
    void fetchReport({
      nextPreset: 'custom',
      nextStart: customStart,
      nextEnd: customEnd,
      nextGranularity: granularity,
    })
  }

  const handleGranularityChange = (nextGranularity: AnalyticsGranularity) => {
    setGranularity(nextGranularity)
    void fetchReport({
      nextPreset: preset,
      nextStart: preset === 'custom' ? customStart : undefined,
      nextEnd: preset === 'custom' ? customEnd : undefined,
      nextGranularity,
    })
  }

  const handleRefresh = () => {
    void fetchReport({
      nextPreset: preset,
      nextStart: preset === 'custom' ? customStart : undefined,
      nextEnd: preset === 'custom' ? customEnd : undefined,
      nextGranularity: granularity,
      forceRefresh: true,
    })
  }

  const isConfigured = data?.configured === true

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <AdminPageHeader
        title="Website Analytics"
        description="Real-time visitor insights, traffic sources, device breakdown, and top-performing pages powered by Google Analytics 4."
        actions={
          <>
            {data?.measurementId && (
              <StatusBadge tone="info" dot>
                Tag: {data.measurementId}
              </StatusBadge>
            )}
            <StatusBadge tone={isConfigured ? 'success' : 'warning'} dot>
              {isConfigured ? 'GA4 Data API Connected' : 'API Setup Required'}
            </StatusBadge>
            <AdminButton
              variant="secondary"
              size="sm"
              disabled={loading || refreshing}
              onClick={handleRefresh}
            >
              <svg
                className={cn('size-3.5', refreshing && 'animate-spin')}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              {refreshing ? 'Refreshing…' : 'Refresh'}
            </AdminButton>
          </>
        }
      />

      {/* Date Range Toolbar */}
      <AdminCard className="p-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                disabled={loading}
                onClick={() => handlePresetSelect(p.id)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border',
                  preset === p.id
                    ? 'bg-blue/20 text-blue-pale border-blue-light/35'
                    : 'bg-card/60 text-text-secondary hover:text-text border-white/[0.06] hover:border-white/[0.14]'
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          {isConfigured && (
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#8E8C9E] tabular-nums">
              <span>
                {data.dateRange.startDate} → {data.dateRange.endDate}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Updated {formatUpdatedTime(data.fetchedAt)}
                {data.cached ? ' (cached)' : ''}
              </span>
            </div>
          )}
        </div>

        {/* Custom Date Range Picker */}
        {preset === 'custom' && (
          <form
            onSubmit={handleApplyCustomRange}
            className="mt-4 pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-end gap-3"
          >
            <div className="flex-1 max-w-[200px]">
              <label
                htmlFor="ga-start-date"
                className="block text-[11px] font-medium text-text-secondary mb-1"
              >
                Start Date
              </label>
              <input
                id="ga-start-date"
                type="date"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                className={cn(adminInputClass, 'py-1.5 text-xs')}
              />
            </div>
            <div className="flex-1 max-w-[200px]">
              <label
                htmlFor="ga-end-date"
                className="block text-[11px] font-medium text-text-secondary mb-1"
              >
                End Date
              </label>
              <input
                id="ga-end-date"
                type="date"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                className={cn(adminInputClass, 'py-1.5 text-xs')}
              />
            </div>
            <AdminButton type="submit" size="sm" disabled={loading}>
              {loading ? 'Loading…' : 'Apply Range'}
            </AdminButton>
            {customRangeError && (
              <p className="text-xs text-red-pale">{customRangeError}</p>
            )}
          </form>
        )}
      </AdminCard>

      {/* Error State */}
      {error && (
        <div className="space-y-3">
          <AlertBanner
            tone="error"
            message={`Google Analytics Data API Error: ${error}`}
            onDismiss={() => setError(null)}
          />
          <div>
            <AdminButton variant="secondary" size="sm" onClick={handleRefresh}>
              Try Again
            </AdminButton>
          </div>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && <AnalyticsSkeleton />}

      {/* Unconfigured Setup Guide (No fabricated data!) */}
      {!loading && data && !data.configured && (
        <AdminCard className="p-6 sm:p-8">
          <div className="max-w-2xl">
            <StatusBadge tone="warning" dot className="mb-4">
              GA4 Data API Credentials Needed
            </StatusBadge>
            <h2 className="text-xl font-heading font-bold text-text mb-2">
              Connect Google Analytics Data API to Display Live Reports
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-6">
              {data.configIssue
                ? data.configIssue
                : 'Client-side GA4 tracking is wired up on your public website, and the secure server-side reporting endpoint is ready. Add your GA4 Data API credentials on the server to pull live visitor reports here.'}
            </p>

            {/* Tracking Status */}
            <div className="rounded-xl bg-card border border-white/[0.08] p-4 mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#8E8C9E]">
                  Frontend GA4 Measurement Tag
                </p>
                <p className="text-sm font-semibold text-text mt-0.5 font-mono">
                  {data.measurementId || 'Not set (NEXT_PUBLIC_GA_MEASUREMENT_ID)'}
                </p>
              </div>
              <StatusBadge tone={data.measurementId ? 'success' : 'warning'} dot>
                {data.measurementId ? 'Tracking Active' : 'Missing ID'}
              </StatusBadge>
            </div>

            {/* Missing Env Vars */}
            {data.missingEnvVars.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8E8C9E] mb-2.5">
                  Missing Server Environment Variables (.env.local / Vercel)
                </p>
                <div className="space-y-2">
                  {data.missingEnvVars.map((envVar) => (
                    <div
                      key={envVar}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#18171b] border border-white/[0.08]"
                    >
                      <code className="text-xs font-mono text-blue-pale">
                        {envVar}
                      </code>
                      <StatusBadge tone="danger">Missing</StatusBadge>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Concise Setup Steps */}
            <div className="rounded-xl bg-[#18171b] border border-white/[0.08] p-5 space-y-3 text-xs text-text-secondary">
              <p className="font-heading font-semibold text-sm text-text">
                Quick Setup Checklist
              </p>
              <ol className="list-decimal list-inside space-y-2 leading-relaxed">
                <li>
                  In <strong className="text-text">Google Cloud Console</strong>,
                  enable the{' '}
                  <strong className="text-text">Google Analytics Data API</strong>{' '}
                  and create a Service Account with a JSON key.
                </li>
                <li>
                  In <strong className="text-text">Google Analytics 4</strong>{' '}
                  (Admin → Property Settings → Property Details), copy your numeric{' '}
                  <code className="text-blue-pale">GA4_PROPERTY_ID</code>.
                </li>
                <li>
                  In <strong className="text-text">GA4 Admin → Property Access Management</strong>,
                  add the service account email with the{' '}
                  <strong className="text-text">Viewer</strong> role.
                </li>
                <li>
                  Add <code className="text-blue-pale">GA4_PROPERTY_ID</code>,{' '}
                  <code className="text-blue-pale">GOOGLE_SERVICE_ACCOUNT_EMAIL</code>,
                  and{' '}
                  <code className="text-blue-pale">
                    GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
                  </code>{' '}
                  to <code className="text-text">.env.local</code> (and Vercel
                  Environment Variables), then restart the server and click{' '}
                  <strong className="text-text">Refresh</strong>.
                </li>
              </ol>
            </div>
          </div>
        </AdminCard>
      )}

      {/* Full Live Analytics Dashboard */}
      {!loading && data && data.configured && (
        <>
          {/* 5 Overview KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Total Visitors */}
            <AdminCard className="p-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-medium text-text-secondary">
                  Total Visitors
                </span>
                <DeltaBadge value={data.overview.visitorsChange} />
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-text tabular-nums">
                {data.overview.totalVisitors.toLocaleString()}
              </div>
              <p className="text-xs text-[#8E8C9E] mt-1.5 tabular-nums">
                {data.overview.newUsers.toLocaleString()} new ·{' '}
                {data.overview.sessions.toLocaleString()} sessions
              </p>
            </AdminCard>

            {/* Total Page Views */}
            <AdminCard className="p-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-medium text-text-secondary">
                  Total Page Views
                </span>
                <DeltaBadge value={data.overview.pageViewsChange} />
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-text tabular-nums">
                {data.overview.totalPageViews.toLocaleString()}
              </div>
              <p className="text-xs text-[#8E8C9E] mt-1.5 tabular-nums">
                {data.overview.sessions > 0
                  ? `${(data.overview.totalPageViews / data.overview.sessions).toFixed(1)} views / session`
                  : 'Across all tracked pages'}
              </p>
            </AdminCard>

            {/* Active Users (Live + Period) */}
            <AdminCard className="p-5 bg-blue/10 border-blue-light/25">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-medium text-blue-pale">
                  Active Users
                </span>
                {data.overview.realtimeActiveUsers !== null ? (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
                    <span className="relative flex size-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full size-2 bg-emerald-400" />
                    </span>
                    Live 30m
                  </span>
                ) : (
                  <span className="text-[11px] text-blue-pale/75">Period</span>
                )}
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-text tabular-nums">
                {data.overview.realtimeActiveUsers !== null
                  ? data.overview.realtimeActiveUsers.toLocaleString()
                  : data.overview.activeUsers.toLocaleString()}
              </div>
              <p className="text-xs text-blue-pale/80 mt-1.5 tabular-nums">
                {data.overview.realtimeActiveUsers !== null
                  ? `${data.overview.activeUsers.toLocaleString()} active in range`
                  : 'Engaged visitors in range'}
              </p>
            </AdminCard>

            {/* Avg Engagement Time */}
            <AdminCard className="p-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-medium text-text-secondary">
                  Avg. Engagement
                </span>
                <DeltaBadge value={data.overview.engagementTimeChange} />
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-text tabular-nums">
                {formatDuration(data.overview.avgEngagementTimeSeconds)}
              </div>
              <p className="text-xs text-[#8E8C9E] mt-1.5">
                Active focus per user
              </p>
            </AdminCard>

            {/* Bounce / Engagement Rate */}
            <AdminCard className="p-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-medium text-text-secondary">
                  Engagement Rate
                </span>
                <DeltaBadge value={data.overview.engagementRateChange} />
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-text tabular-nums">
                {data.overview.engagementRate}%
              </div>
              <p className="text-xs text-[#8E8C9E] mt-1.5 tabular-nums">
                Bounce rate: {data.overview.bounceRate}%
              </p>
            </AdminCard>
          </div>

          {/* Main Charts Row: Trend + Device Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <AdminCard className="lg:col-span-8 overflow-hidden">
              <TimeSeriesAreaChart
                points={data.timeSeries}
                granularity={granularity}
                onGranularityChange={handleGranularityChange}
                disabled={loading || refreshing}
              />
            </AdminCard>

            <AdminCard className="lg:col-span-4">
              <DeviceDonutChart devices={data.devices} />
            </AdminCard>
          </div>

          {/* Traffic Sources & Countries Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Traffic Sources */}
            <AdminCard className="overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.08]">
                <h2 className="font-heading font-semibold text-sm text-text">
                  Traffic Sources
                </h2>
                <p className="text-xs text-[#8E8C9E] mt-0.5">
                  Top acquisition channels and source/medium breakdown
                </p>
              </div>
              {data.trafficSources.length === 0 ? (
                <EmptyState
                  title="No traffic source data"
                  description="Acquisition channels will appear here once sessions are recorded."
                />
              ) : (
                <div className="p-5 space-y-3.5">
                  {data.trafficSources.map((src, idx) => (
                    <div key={`${src.channel}-${src.sourceMedium}-${idx}`}>
                      <div className="flex items-center justify-between gap-3 text-xs mb-1.5">
                        <div className="min-w-0">
                          <span className="font-medium text-text">
                            {src.channel}
                          </span>
                          <span className="text-[#8E8C9E] ml-2 truncate">
                            {src.sourceMedium}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0 tabular-nums">
                          <span className="text-[#8E8C9E]">
                            {src.sessions.toLocaleString()} sessions
                          </span>
                          <span className="font-semibold text-text w-10 text-right">
                            {src.share}%
                          </span>
                        </div>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.max(2, src.share)}%`,
                            background:
                              idx % 2 === 0
                                ? 'linear-gradient(90deg, #1A56C8, #4A7DE8)'
                                : 'linear-gradient(90deg, #C01C15, #F04840)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </AdminCard>

            {/* Country-wise Visitors */}
            <AdminCard className="overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.08]">
                <h2 className="font-heading font-semibold text-sm text-text">
                  Country-wise Visitors
                </h2>
                <p className="text-xs text-[#8E8C9E] mt-0.5">
                  Geographic distribution of website visitors
                </p>
              </div>
              {data.countries.length === 0 ? (
                <EmptyState
                  title="No country data"
                  description="Visitor locations will populate once GA4 receives traffic."
                />
              ) : (
                <div className="p-5 space-y-3.5">
                  {data.countries.map((c) => (
                    <div key={`${c.country}-${c.countryCode}`}>
                      <div className="flex items-center justify-between gap-3 text-xs mb-1.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="px-1.5 py-0.5 rounded bg-card border border-white/[0.08] font-mono text-[10px] text-blue-pale uppercase shrink-0">
                            {c.countryCode}
                          </span>
                          <span className="font-medium text-text truncate">
                            {c.country}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0 tabular-nums">
                          <span className="text-[#8E8C9E]">
                            {c.visitors.toLocaleString()} visitors
                          </span>
                          <span className="font-semibold text-text w-10 text-right">
                            {c.share}%
                          </span>
                        </div>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#4A7DE8] transition-all duration-500"
                          style={{ width: `${Math.max(2, c.share)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </AdminCard>
          </div>

          {/* Top Pages Table */}
          <AdminCard className="overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
              <div>
                <h2 className="font-heading font-semibold text-sm text-text">
                  Top Pages
                </h2>
                <p className="text-xs text-[#8E8C9E] mt-0.5">
                  Most visited pages ranked by total views
                </p>
              </div>
              <span className="text-xs text-[#8E8C9E] tabular-nums">
                {data.topPages.length} pages
              </span>
            </div>

            {data.topPages.length === 0 ? (
              <EmptyState
                title="No page views recorded"
                description="Top pages will appear once visitors browse your public pages."
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.06] text-[11px] font-semibold uppercase tracking-wider text-[#8E8C9E]">
                      <th className="py-3 px-5">Page Title &amp; URL</th>
                      <th className="py-3 px-4 text-right">Total Views</th>
                      <th className="py-3 px-4 text-right">Unique Visitors</th>
                      <th className="py-3 px-4 text-right hidden sm:table-cell">
                        Avg. Time
                      </th>
                      <th className="py-3 px-5 text-right hidden md:table-cell">
                        Bounce Rate
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-sm">
                    {data.topPages.map((pg, idx) => {
                      const isSafePath = pg.path.startsWith('/')
                      return (
                        <tr
                          key={`${pg.path}-${idx}`}
                          className="hover:bg-white/[0.025] transition-colors"
                        >
                          <td className="py-3.5 px-5 max-w-md">
                            <p className="font-medium text-text truncate">
                              {pg.title}
                            </p>
                            {isSafePath ? (
                              <Link
                                href={pg.path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-mono text-blue-pale/85 hover:text-blue-pale hover:underline truncate block mt-0.5"
                              >
                                {pg.path} ↗
                              </Link>
                            ) : (
                              <span className="text-xs font-mono text-[#8E8C9E] truncate block mt-0.5">
                                {pg.path}
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right font-semibold text-text tabular-nums">
                            {pg.views.toLocaleString()}
                          </td>
                          <td className="py-3.5 px-4 text-right text-text-secondary tabular-nums">
                            {pg.visitors.toLocaleString()}
                          </td>
                          <td className="py-3.5 px-4 text-right text-text-secondary tabular-nums hidden sm:table-cell">
                            {formatDuration(pg.avgDurationSeconds)}
                          </td>
                          <td className="py-3.5 px-5 text-right text-text-secondary tabular-nums hidden md:table-cell">
                            {pg.bounceRate}%
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </AdminCard>

          {/* Visitor Activity & Realtime Pulse */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Live Pages (Last 30 Minutes) */}
            <AdminCard className="lg:col-span-7 overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading font-semibold text-sm text-text">
                    Live Visitor Activity (Last 30 min)
                  </h2>
                  <p className="text-xs text-[#8E8C9E] mt-0.5">
                    Pages actively being viewed right now via GA4 Realtime API
                  </p>
                </div>
                <StatusBadge
                  tone={data.realtimeActivity.available ? 'success' : 'neutral'}
                  dot
                >
                  {data.realtimeActivity.available
                    ? `${data.realtimeActivity.activeUsers30m} active`
                    : 'Unavailable'}
                </StatusBadge>
              </div>

              {!data.realtimeActivity.available ||
              data.realtimeActivity.topActivePages.length === 0 ? (
                <EmptyState
                  title="No active visitors in the last 30 minutes"
                  description="When visitors browse your live site, their active pages will appear here."
                />
              ) : (
                <div className="divide-y divide-white/[0.06]">
                  {data.realtimeActivity.topActivePages.map((row, idx) => (
                    <div
                      key={`${row.title}-${idx}`}
                      className="flex items-center justify-between gap-4 px-5 py-3"
                    >
                      <p className="text-sm text-text truncate">{row.title}</p>
                      <div className="flex items-center gap-3 shrink-0 text-xs tabular-nums">
                        <span className="text-emerald-300 font-medium">
                          {row.activeUsers} users
                        </span>
                        <span className="text-[#8E8C9E]">
                          {row.views} views
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </AdminCard>

            {/* Live Locations & Acquisition Highlights */}
            <AdminCard className="lg:col-span-5 overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.08]">
                <h2 className="font-heading font-semibold text-sm text-text">
                  Active Locations &amp; Devices
                </h2>
                <p className="text-xs text-[#8E8C9E] mt-0.5">
                  Recent visitor sessions by country and device
                </p>
              </div>

              {data.realtimeActivity.recentLocations.length === 0 ? (
                <div className="p-5 space-y-3">
                  <p className="text-xs text-[#8E8C9E]">
                    No live sessions in the last 30 minutes. Summary for{' '}
                    <span className="text-text">
                      {data.dateRange.startDate} → {data.dateRange.endDate}
                    </span>
                    :
                  </p>
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="rounded-lg bg-card/70 border border-white/[0.06] p-3.5">
                      <p className="text-[11px] text-[#8E8C9E]">New Visitors</p>
                      <p className="text-lg font-heading font-bold text-text tabular-nums mt-0.5">
                        {data.overview.newUsers.toLocaleString()}
                      </p>
                    </div>
                    <div className="rounded-lg bg-card/70 border border-white/[0.06] p-3.5">
                      <p className="text-[11px] text-[#8E8C9E]">Total Sessions</p>
                      <p className="text-lg font-heading font-bold text-text tabular-nums mt-0.5">
                        {data.overview.sessions.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-white/[0.06]">
                  {data.realtimeActivity.recentLocations.map((loc, idx) => (
                    <div
                      key={`${loc.country}-${loc.device}-${idx}`}
                      className="flex items-center justify-between gap-3 px-5 py-3 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="size-2 rounded-full bg-emerald-400 shrink-0" />
                        <span className="font-medium text-text truncate">
                          {loc.country}
                        </span>
                        <span className="text-[#8E8C9E] capitalize">
                          · {loc.device}
                        </span>
                      </div>
                      <span className="font-semibold text-text tabular-nums shrink-0">
                        {loc.activeUsers} active
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </AdminCard>
          </div>
        </>
      )}
    </div>
  )
}
