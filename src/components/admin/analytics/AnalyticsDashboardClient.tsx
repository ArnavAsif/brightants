'use client'

import { useCallback, useEffect, useState } from 'react'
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

function pluralize(count: number, singular: string, plural?: string): string {
  return `${count.toLocaleString()} ${count === 1 ? singular : (plural ?? `${singular}s`)}`
}

const EVENT_LABELS: Record<string, string> = {
  page_view: 'Page Views',
  scroll: 'Deep Scrolls (90%)',
  user_engagement: 'Engaged Interactions',
  first_visit: 'First-Time Visits',
  session_start: 'Sessions Started',
  click: 'Outbound Link Clicks',
  file_download: 'File Downloads',
  view_search_results: 'Site Searches',
}

function formatEventLabel(name: string): string {
  if (EVENT_LABELS[name]) return EVENT_LABELS[name]
  return name
    .split('_')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
    .join(' ')
}

function LivePill({ label = 'Live 30m' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 shrink-0">
      <span className="relative flex size-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full size-1.5 bg-emerald-400" />
      </span>
      {label}
    </span>
  )
}

function SyncingPill() {
  return (
    <span className="inline-flex items-center text-[11px] font-medium px-1.5 py-0.5 rounded bg-white/[0.06] text-[#9A98A8] shrink-0">
      24h sync
    </span>
  )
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
  const [autoRefresh, setAutoRefresh] = useState(false)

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

  const handleRefresh = useCallback(() => {
    void fetchReport({
      nextPreset: preset,
      nextStart: preset === 'custom' ? customStart : undefined,
      nextEnd: preset === 'custom' ? customEnd : undefined,
      nextGranularity: granularity,
      forceRefresh: true,
    })
  }, [fetchReport, preset, customStart, customEnd, granularity])

  useEffect(() => {
    if (!autoRefresh) return
    const timer = window.setInterval(() => {
      handleRefresh()
    }, 30_000)
    return () => window.clearInterval(timer)
  }, [autoRefresh, handleRefresh])

  const isConfigured = data?.configured === true
  const hasStandardData =
    isConfigured &&
    (data.overview.totalVisitors > 0 ||
      data.overview.totalPageViews > 0 ||
      data.timeSeries.length > 0)
  const hasLiveData =
    isConfigured &&
    data.realtimeActivity.available &&
    (data.realtimeActivity.activeUsers30m > 0 ||
      data.realtimeActivity.pageViews30m > 0)
  const showLiveFallback =
    isConfigured &&
    !hasStandardData &&
    hasLiveData &&
    data.dateRange.preset !== 'custom'

  const effectiveTimeSeries =
    isConfigured && data.timeSeries.length > 0
      ? data.timeSeries
      : showLiveFallback
        ? data.realtimeActivity.minuteSeries
        : []
  const effectiveDevices =
    isConfigured && data.devices.length > 0
      ? data.devices
      : showLiveFallback
        ? data.realtimeActivity.devices
        : []
  const effectiveCountries =
    isConfigured && data.countries.length > 0
      ? data.countries
      : showLiveFallback
        ? data.realtimeActivity.countries
        : []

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
            {isConfigured && (
              <button
                type="button"
                onClick={() => setAutoRefresh((v) => !v)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors',
                  autoRefresh
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : 'bg-card/60 text-text-secondary hover:text-text border-white/[0.08]'
                )}
                title="Automatically refresh analytics every 30 seconds"
              >
                <span
                  className={cn(
                    'size-1.5 rounded-full',
                    autoRefresh ? 'bg-emerald-400 animate-pulse' : 'bg-[#7A7888]'
                  )}
                />
                {autoRefresh ? 'Auto: 30s' : 'Auto-refresh'}
              </button>
            )}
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
          {/* Clear Notice when Live Data is Flowing while Historical GA4 Reports are Still Syncing */}
          {showLiveFallback && (
            <div className="rounded-xl bg-blue/10 border border-blue-light/25 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <LivePill label="Live Data Active" />
                  <p className="text-sm font-heading font-semibold text-text">
                    Showing real-time 30-minute analytics while GA4 processes historical reports
                  </p>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Your website is actively sending traffic to GA4 right now (
                  <strong className="text-text">
                    {pluralize(data.realtimeActivity.activeUsers30m, 'active visitor')}
                  </strong>
                  ,{' '}
                  <strong className="text-text">
                    {pluralize(data.realtimeActivity.pageViews30m, 'page view')}
                  </strong>
                  ). On a newly connected GA4 property, Google takes up to 24 hours to build
                  standard daily/30-day reports (Traffic Sources, Avg. Time &amp; Bounce Rate) —
                  once processed, all historical charts will populate automatically.
                </p>
              </div>
            </div>
          )}

          {/* 5 Overview KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* 1. Active Right Now (Deduplicated Unique Visitors in Last 30m) */}
            <AdminCard className="p-5 bg-blue/10 border-blue-light/25">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-medium text-blue-pale">
                  Active Right Now
                </span>
                {data.overview.realtimeActiveUsers !== null ? (
                  <LivePill />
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
                  ? hasStandardData
                    ? `Unique in 30m · ${data.overview.activeUsers.toLocaleString()} in range`
                    : 'Unique visitors in last 30 min'
                  : 'Engaged visitors in range'}
              </p>
            </AdminCard>

            {/* 2. Total Visitors */}
            <AdminCard className="p-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-medium text-text-secondary">
                  Total Visitors
                </span>
                {showLiveFallback ? (
                  <LivePill />
                ) : (
                  <DeltaBadge value={data.overview.visitorsChange} />
                )}
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-text tabular-nums">
                {(showLiveFallback
                  ? data.realtimeActivity.activeUsers30m
                  : data.overview.totalVisitors
                ).toLocaleString()}
              </div>
              <p className="text-xs text-[#8E8C9E] mt-1.5 tabular-nums">
                {showLiveFallback
                  ? 'Last 30 min · 24h report syncing'
                  : `${data.overview.newUsers.toLocaleString()} new · ${data.overview.sessions.toLocaleString()} sessions`}
              </p>
            </AdminCard>

            {/* 3. Total Page Views */}
            <AdminCard className="p-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-medium text-text-secondary">
                  Total Page Views
                </span>
                {showLiveFallback ? (
                  <LivePill />
                ) : (
                  <DeltaBadge value={data.overview.pageViewsChange} />
                )}
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-text tabular-nums">
                {(showLiveFallback
                  ? data.realtimeActivity.pageViews30m
                  : data.overview.totalPageViews
                ).toLocaleString()}
              </div>
              <p className="text-xs text-[#8E8C9E] mt-1.5 tabular-nums">
                {showLiveFallback
                  ? 'Pages loaded in last 30 min'
                  : data.overview.sessions > 0
                    ? `${(data.overview.totalPageViews / data.overview.sessions).toFixed(1)} views / session`
                    : 'Across all tracked pages'}
              </p>
            </AdminCard>

            {/* 4. Avg. Time on Site */}
            <AdminCard className="p-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-medium text-text-secondary">
                  Avg. Time on Site
                </span>
                {showLiveFallback ? (
                  <SyncingPill />
                ) : (
                  <DeltaBadge value={data.overview.engagementTimeChange} />
                )}
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-text tabular-nums">
                {showLiveFallback
                  ? '—'
                  : formatDuration(data.overview.avgEngagementTimeSeconds)}
              </div>
              <p className="text-xs text-[#8E8C9E] mt-1.5">
                {showLiveFallback
                  ? 'Ready after GA4 24h sync'
                  : 'Average active time per visitor'}
              </p>
            </AdminCard>

            {/* 5. Engagement & Bounce Rate */}
            <AdminCard className="p-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-medium text-text-secondary">
                  Engagement Rate
                </span>
                {showLiveFallback ? (
                  <SyncingPill />
                ) : (
                  <DeltaBadge value={data.overview.engagementRateChange} />
                )}
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-text tabular-nums">
                {showLiveFallback ? '—' : `${data.overview.engagementRate}%`}
              </div>
              <p className="text-xs text-[#8E8C9E] mt-1.5 tabular-nums">
                {showLiveFallback
                  ? 'Bounce rate ready after 24h sync'
                  : `Bounce rate: ${data.overview.bounceRate}%`}
              </p>
            </AdminCard>
          </div>

          {/* Main Charts Row: Trend + Device Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <AdminCard className="lg:col-span-8 overflow-hidden">
              <TimeSeriesAreaChart
                points={effectiveTimeSeries}
                granularity={granularity}
                onGranularityChange={handleGranularityChange}
                disabled={loading || refreshing}
                title={
                  showLiveFallback
                    ? 'Live Activity Over Last 30 Minutes'
                    : 'Visitors & Page Views Over Time'
                }
                subtitle={
                  showLiveFallback
                    ? 'Minute-by-minute active visitors and page views via GA4 Realtime API'
                    : 'Track audience growth and content engagement across your selected period'
                }
                badge={showLiveFallback ? <LivePill /> : undefined}
                hideGranularity={showLiveFallback}
              />
            </AdminCard>

            <AdminCard className="lg:col-span-4">
              <DeviceDonutChart
                devices={effectiveDevices}
                badge={showLiveFallback ? <LivePill /> : undefined}
                centerLabel={showLiveFallback ? 'Active Users' : 'Total Visitors'}
              />
            </AdminCard>
          </div>

          {/* Traffic Sources (or Live Tracked Events during 24h sync) & Countries Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Traffic Sources / Live Tracked Events */}
            <AdminCard className="overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading font-semibold text-sm text-text">
                    {data.trafficSources.length === 0 &&
                    showLiveFallback &&
                    data.realtimeActivity.events.length > 0
                      ? 'Live Website Events'
                      : 'Traffic Sources'}
                  </h2>
                  <p className="text-xs text-[#8E8C9E] mt-0.5">
                    {data.trafficSources.length === 0 &&
                    showLiveFallback &&
                    data.realtimeActivity.events.length > 0
                      ? 'Real-time visitor interactions recorded in the last 30 minutes'
                      : 'Top acquisition channels and source/medium breakdown'}
                  </p>
                </div>
                {data.trafficSources.length === 0 &&
                  showLiveFallback &&
                  data.realtimeActivity.events.length > 0 && <LivePill />}
              </div>
              {data.trafficSources.length > 0 ? (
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
                            {pluralize(src.sessions, 'session')}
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
              ) : showLiveFallback && data.realtimeActivity.events.length > 0 ? (
                <div className="p-5 space-y-4">
                  <div className="space-y-3">
                    {(() => {
                      const maxEvent = Math.max(
                        1,
                        ...data.realtimeActivity.events.map((e) => e.count)
                      )
                      return data.realtimeActivity.events.map((ev, idx) => {
                        const pct = Math.round((ev.count / maxEvent) * 100)
                        return (
                          <div key={ev.name}>
                            <div className="flex items-center justify-between gap-3 text-xs mb-1.5">
                              <span className="font-medium text-text">
                                {formatEventLabel(ev.name)}
                              </span>
                              <span className="font-semibold text-text tabular-nums">
                                {ev.count.toLocaleString()}
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-500"
                                style={{
                                  width: `${Math.max(4, pct)}%`,
                                  background:
                                    idx % 2 === 0
                                      ? 'linear-gradient(90deg, #1A56C8, #4A7DE8)'
                                      : 'linear-gradient(90deg, #C01C15, #F04840)',
                                }}
                              />
                            </div>
                          </div>
                        )
                      })
                    })()}
                  </div>
                  <p className="text-[11px] text-[#8E8C9E] pt-2 border-t border-white/[0.06]">
                    Traffic acquisition channels (Direct, Google, Social) appear here automatically
                    once GA4 completes its first 24-hour session attribution sync.
                  </p>
                </div>
              ) : (
                <EmptyState
                  title="No traffic source data yet"
                  description="Acquisition channels (Direct, Google Search, Social) appear once GA4 finishes processing sessions."
                />
              )}
            </AdminCard>

            {/* Country-wise Visitors */}
            <AdminCard className="overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading font-semibold text-sm text-text">
                    Country-wise Visitors
                  </h2>
                  <p className="text-xs text-[#8E8C9E] mt-0.5">
                    Geographic distribution of website visitors
                  </p>
                </div>
                {data.countries.length === 0 && showLiveFallback && effectiveCountries.length > 0 && (
                  <LivePill />
                )}
              </div>
              {effectiveCountries.length === 0 ? (
                <EmptyState
                  title="No country data"
                  description="Visitor locations will populate once GA4 receives traffic."
                />
              ) : (
                <div className="p-5 space-y-3.5">
                  {effectiveCountries.map((c) => (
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
                            {pluralize(c.visitors, 'visitor')}
                            {c.pageViews > 0 ? ` · ${pluralize(c.pageViews, 'view')}` : ''}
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
                <div className="flex items-center gap-2">
                  <h2 className="font-heading font-semibold text-sm text-text">
                    Top Pages
                  </h2>
                  {data.topPages.length === 0 &&
                    showLiveFallback &&
                    data.realtimeActivity.topActivePages.length > 0 && <LivePill />}
                </div>
                <p className="text-xs text-[#8E8C9E] mt-0.5">
                  Most visited pages ranked by total views
                </p>
              </div>
              <span className="text-xs text-[#8E8C9E] tabular-nums">
                {data.topPages.length > 0
                  ? pluralize(data.topPages.length, 'page')
                  : showLiveFallback
                    ? pluralize(data.realtimeActivity.topActivePages.length, 'page')
                    : '0 pages'}
              </span>
            </div>

            {data.topPages.length > 0 ? (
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
            ) : showLiveFallback && data.realtimeActivity.topActivePages.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.06] text-[11px] font-semibold uppercase tracking-wider text-[#8E8C9E]">
                      <th className="py-3 px-5">Page Title</th>
                      <th className="py-3 px-4 text-right">Live Views (30m)</th>
                      <th className="py-3 px-4 text-right">Active Visitors</th>
                      <th className="py-3 px-5 text-right hidden sm:table-cell">
                        Share of Views
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-sm">
                    {data.realtimeActivity.topActivePages.map((pg, idx) => {
                      const share =
                        data.realtimeActivity.pageViews30m > 0
                          ? Math.round(
                              (pg.views / data.realtimeActivity.pageViews30m) * 100
                            )
                          : 0
                      return (
                        <tr
                          key={`${pg.title}-${idx}`}
                          className="hover:bg-white/[0.025] transition-colors"
                        >
                          <td className="py-3.5 px-5 max-w-md">
                            <p className="font-medium text-text truncate">
                              {pg.title}
                            </p>
                          </td>
                          <td className="py-3.5 px-4 text-right font-semibold text-text tabular-nums">
                            {pg.views.toLocaleString()}
                          </td>
                          <td className="py-3.5 px-4 text-right text-emerald-300 tabular-nums">
                            {pg.activeUsers.toLocaleString()}
                          </td>
                          <td className="py-3.5 px-5 text-right text-text-secondary tabular-nums hidden sm:table-cell">
                            {share}%
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyState
                title="No page views recorded"
                description="Top pages will appear once visitors browse your public pages."
              />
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
                    Pages viewed right now (a visitor viewing multiple pages appears on each page)
                  </p>
                </div>
                <StatusBadge
                  tone={data.realtimeActivity.available ? 'success' : 'neutral'}
                  dot
                >
                  {data.realtimeActivity.available
                    ? `${pluralize(data.realtimeActivity.activeUsers30m, 'active user')} · ${pluralize(data.realtimeActivity.pageViews30m, 'view')}`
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
                          {pluralize(row.activeUsers, 'user')}
                        </span>
                        <span className="text-[#8E8C9E]">
                          {pluralize(row.views, 'view')}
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
                  Where live visitors are browsing from right now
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
                      key={`${loc.city || ''}-${loc.country}-${loc.device}-${idx}`}
                      className="flex items-center justify-between gap-3 px-5 py-3 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="size-2 rounded-full bg-emerald-400 shrink-0" />
                        <span className="font-medium text-text truncate">
                          {loc.city ? `${loc.city}, ${loc.country}` : loc.country}
                        </span>
                        <span className="text-[#8E8C9E] capitalize shrink-0">
                          · {loc.device}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0 tabular-nums">
                        <span className="font-semibold text-text">
                          {pluralize(loc.activeUsers, 'user')}
                        </span>
                        {loc.views > 0 && (
                          <span className="text-[#8E8C9E]">
                            {pluralize(loc.views, 'view')}
                          </span>
                        )}
                      </div>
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
