import crypto from 'crypto'
import type {
  AnalyticsCountryMetric,
  AnalyticsDateRange,
  AnalyticsDeviceBreakdown,
  AnalyticsGranularity,
  AnalyticsOverviewMetrics,
  AnalyticsPayload,
  AnalyticsPreset,
  AnalyticsRealtimeActivity,
  AnalyticsReportData,
  AnalyticsTimeSeriesPoint,
  AnalyticsTopPage,
  AnalyticsTrafficSource,
} from '@/types/analytics'

const GA_DATA_API_BASE = 'https://analyticsdata.googleapis.com/v1beta'
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token'
const ANALYTICS_READONLY_SCOPE = 'https://www.googleapis.com/auth/analytics.readonly'

const REPORT_CACHE_TTL_MS = 45 * 1000 // 45 seconds for fresh analytics without quota spikes
const REPORT_CACHE_MAX_ENTRIES = 30

interface CachedToken {
  accessToken: string
  expiresAt: number
}

interface CachedReport {
  data: AnalyticsReportData
  expiresAt: number
}

let cachedToken: CachedToken | null = null
const reportCache = new Map<string, CachedReport>()

interface Ga4Config {
  propertyId: string
  clientEmail: string
  privateKey: string
  measurementId: string | null
}

function cleanEnvValue(raw: string | undefined): string {
  return (raw || '').trim().replace(/^["']+|["']+$/g, '').trim()
}

function normalizePrivateKey(raw: string): string {
  const cleaned = cleanEnvValue(raw)
  return cleaned.replace(/\\n/g, '\n')
}

export function getGa4ConfigStatus(): {
  config: Ga4Config | null
  measurementId: string | null
  missingEnvVars: string[]
  configIssue?: string
} {
  const measurementId = cleanEnvValue(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) || null
  const rawPropertyId = cleanEnvValue(process.env.GA4_PROPERTY_ID)
  const propertyId = rawPropertyId.replace(/^properties\//i, '')
  const clientEmail = cleanEnvValue(process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL)
  const rawPrivateKey = cleanEnvValue(process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY)

  const missingEnvVars: string[] = []
  if (!propertyId) missingEnvVars.push('GA4_PROPERTY_ID')
  if (!clientEmail) missingEnvVars.push('GOOGLE_SERVICE_ACCOUNT_EMAIL')
  if (!rawPrivateKey) missingEnvVars.push('GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY')

  if (missingEnvVars.length > 0) {
    return { config: null, measurementId, missingEnvVars }
  }

  if (!/^\d+$/.test(propertyId)) {
    return {
      config: null,
      measurementId,
      missingEnvVars: [],
      configIssue:
        'GA4_PROPERTY_ID must be the numeric GA4 Property ID (e.g. 123456789), not the G-XXXXXXXXXX Measurement ID.',
    }
  }

  const privateKey = normalizePrivateKey(rawPrivateKey)
  if (!privateKey.includes('BEGIN') || !privateKey.includes('PRIVATE KEY')) {
    return {
      config: null,
      measurementId,
      missingEnvVars: [],
      configIssue:
        'GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY does not appear to be a valid PEM private key.',
    }
  }

  return {
    config: { propertyId, clientEmail, privateKey, measurementId },
    measurementId,
    missingEnvVars: [],
  }
}

function base64UrlEncode(input: Buffer | string): string {
  const buf = typeof input === 'string' ? Buffer.from(input, 'utf8') : input
  return buf
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '')
}

async function getGoogleAccessToken(config: Ga4Config): Promise<string> {
  const now = Date.now()
  if (cachedToken && cachedToken.expiresAt > now + 120_000) {
    return cachedToken.accessToken
  }

  const iat = Math.floor(now / 1000)
  const exp = iat + 3600

  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const payload = base64UrlEncode(
    JSON.stringify({
      iss: config.clientEmail,
      scope: ANALYTICS_READONLY_SCOPE,
      aud: GOOGLE_TOKEN_URL,
      iat,
      exp,
    })
  )

  const signingInput = `${header}.${payload}`
  const signer = crypto.createSign('RSA-SHA256')
  signer.update(signingInput)
  signer.end()

  let signature: string
  try {
    signature = base64UrlEncode(signer.sign(config.privateKey))
  } catch {
    throw new Error(
      'Unable to sign Google OAuth JWT — check that GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY is a valid RSA private key with escaped \\n newlines.'
    )
  }

  const assertion = `${signingInput}.${signature}`
  const body = new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion,
  })

  const res = await fetch(GOOGLE_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
    cache: 'no-store',
  })

  const json = (await res.json().catch(() => ({}))) as {
    access_token?: string
    expires_in?: number
    error?: string
    error_description?: string
  }

  if (!res.ok || !json.access_token) {
    throw new Error(
      json.error_description ||
        json.error ||
        'Google OAuth2 token exchange failed. Verify your service account credentials.'
    )
  }

  cachedToken = {
    accessToken: json.access_token,
    expiresAt: now + (json.expires_in ?? 3600) * 1000,
  }

  return cachedToken.accessToken
}

interface Ga4RunReportRow {
  dimensionValues?: Array<{ value?: string }>
  metricValues?: Array<{ value?: string }>
}

interface Ga4RunReportResponse {
  rows?: Ga4RunReportRow[]
  metadata?: {
    timeZone?: string
    currencyCode?: string
  }
  error?: {
    code?: number
    message?: string
    status?: string
  }
}

function mapGa4ApiError(status: number, message?: string): string {
  const lower = (message || '').toLowerCase()
  if (status === 403 || lower.includes('permission') || lower.includes('sufficient permissions')) {
    return 'Permission denied by Google Analytics. Make sure your service account email has Viewer access in GA4 Admin -> Property Access Management.'
  }
  if (lower.includes('has not been used') || lower.includes('disabled')) {
    return 'Google Analytics Data API is not enabled for this Google Cloud project. Enable "Google Analytics Data API" in Google Cloud Console.'
  }
  if (status === 404 || lower.includes('not found')) {
    return 'GA4 Property not found. Double-check GA4_PROPERTY_ID (must be your numeric Property ID).'
  }
  if (status === 429 || lower.includes('quota')) {
    return 'Google Analytics API quota temporarily exceeded. Please wait a moment and try refreshing.'
  }
  return message || `Google Analytics Data API returned HTTP ${status}.`
}

async function runGa4Endpoint(
  config: Ga4Config,
  accessToken: string,
  endpoint: 'runReport' | 'runRealtimeReport',
  payload: Record<string, unknown>
): Promise<Ga4RunReportResponse> {
  const url = `${GA_DATA_API_BASE}/properties/${config.propertyId}:${endpoint}`
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    cache: 'no-store',
  })

  const data = (await res.json().catch(() => ({}))) as Ga4RunReportResponse

  if (!res.ok) {
    throw new Error(mapGa4ApiError(res.status, data.error?.message))
  }

  return data
}

function formatDateInTimeZone(d: Date, timeZone?: string): string {
  if (timeZone) {
    try {
      const formatted = new Intl.DateTimeFormat('en-CA', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(d)
      if (/^\d{4}-\d{2}-\d{2}$/.test(formatted)) {
        return formatted
      }
    } catch {
      // Fall back to UTC if invalid timezone
    }
  }
  const y = d.getUTCFullYear()
  const m = String(d.getUTCMonth() + 1).padStart(2, '0')
  const day = String(d.getUTCDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function addUtcDays(dateStr: string, deltaDays: number): string {
  const [y, m, d] = dateStr.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays))
  return formatDateInTimeZone(dt)
}

function diffDaysInclusive(start: string, end: string): number {
  const [sy, sm, sd] = start.split('-').map(Number)
  const [ey, em, ed] = end.split('-').map(Number)
  const startMs = Date.UTC(sy, sm - 1, sd)
  const endMs = Date.UTC(ey, em - 1, ed)
  return Math.max(1, Math.round((endMs - startMs) / 86_400_000) + 1)
}

export function resolveAnalyticsDateRange(params: {
  preset: AnalyticsPreset
  startDate?: string
  endDate?: string
  granularity?: AnalyticsGranularity
  timeZone?: string
}): AnalyticsDateRange {
  const today = formatDateInTimeZone(new Date(), params.timeZone)
  let startDate = today
  let endDate = today
  let preset = params.preset

  if (preset === 'today') {
    startDate = today
    endDate = today
  } else if (preset === '7d') {
    startDate = addUtcDays(today, -6)
    endDate = today
  } else if (preset === '30d') {
    startDate = addUtcDays(today, -29)
    endDate = today
  } else if (preset === '90d') {
    startDate = addUtcDays(today, -89)
    endDate = today
  } else if (preset === 'custom' && params.startDate && params.endDate) {
    startDate = params.startDate
    endDate = params.endDate
  } else {
    preset = '30d'
    startDate = addUtcDays(today, -29)
    endDate = today
  }

  const spanDays = diffDaysInclusive(startDate, endDate)
  const previousEndDate = addUtcDays(startDate, -1)
  const previousStartDate = addUtcDays(previousEndDate, -(spanDays - 1))

  const granularity: AnalyticsGranularity =
    params.granularity ??
    (spanDays > 62 ? 'weekly' : 'daily')

  return {
    preset,
    startDate,
    endDate,
    previousStartDate,
    previousEndDate,
    granularity,
  }
}

function buildGa4ApiDateRanges(dateRange: AnalyticsDateRange): {
  current: Array<{ startDate: string; endDate: string }>
  previous: Array<{ startDate: string; endDate: string }>
} {
  // Using GA4 relative keywords for presets ensures GA4 evaluates dates in the property's own timezone
  if (dateRange.preset === 'today') {
    return {
      current: [{ startDate: 'today', endDate: 'today' }],
      previous: [{ startDate: 'yesterday', endDate: 'yesterday' }],
    }
  }
  if (dateRange.preset === '7d') {
    return {
      current: [{ startDate: '6daysAgo', endDate: 'today' }],
      previous: [{ startDate: '13daysAgo', endDate: '7daysAgo' }],
    }
  }
  if (dateRange.preset === '30d') {
    return {
      current: [{ startDate: '29daysAgo', endDate: 'today' }],
      previous: [{ startDate: '59daysAgo', endDate: '30daysAgo' }],
    }
  }
  if (dateRange.preset === '90d') {
    return {
      current: [{ startDate: '89daysAgo', endDate: 'today' }],
      previous: [{ startDate: '179daysAgo', endDate: '90daysAgo' }],
    }
  }
  return {
    current: [{ startDate: dateRange.startDate, endDate: dateRange.endDate }],
    previous: [
      { startDate: dateRange.previousStartDate, endDate: dateRange.previousEndDate },
    ],
  }
}

function toNumber(val?: string): number {
  const n = Number(val)
  return Number.isFinite(n) ? n : 0
}

function percentDelta(current: number, previous: number): number | null {
  if (previous <= 0) {
    return current > 0 ? 100 : null
  }
  return Number((((current - previous) / previous) * 100).toFixed(1))
}

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

function formatTimeSeriesLabel(raw: string, granularity: AnalyticsGranularity): string {
  if (granularity === 'daily' && /^\d{8}$/.test(raw)) {
    const monthIdx = Number(raw.slice(4, 6)) - 1
    const day = Number(raw.slice(6, 8))
    return `${MONTH_NAMES[monthIdx] ?? raw.slice(4, 6)} ${day}`
  }
  if (granularity === 'weekly' && /^\d{6}$/.test(raw)) {
    const week = raw.slice(4, 6)
    return `Wk ${Number(week)}`
  }
  if (granularity === 'monthly' && /^\d{6}$/.test(raw)) {
    const year = raw.slice(2, 4)
    const monthIdx = Number(raw.slice(4, 6)) - 1
    return `${MONTH_NAMES[monthIdx] ?? raw.slice(4, 6)} '${year}`
  }
  return raw
}

function parseOverview(
  currentRes: Ga4RunReportResponse,
  previousRes: Ga4RunReportResponse,
  realtimeUsers: number | null
): AnalyticsOverviewMetrics {
  const cur = currentRes.rows?.[0]?.metricValues ?? []
  const prev = previousRes.rows?.[0]?.metricValues ?? []

  const totalVisitors = toNumber(cur[0]?.value)
  const totalPageViews = toNumber(cur[1]?.value)
  const activeUsers = toNumber(cur[2]?.value)
  const engagementDuration = toNumber(cur[3]?.value)
  const bounceRateRaw = toNumber(cur[4]?.value) * 100
  const engagementRateRaw = toNumber(cur[5]?.value) * 100
  const sessions = toNumber(cur[6]?.value)
  const newUsers = toNumber(cur[7]?.value)

  const prevVisitors = toNumber(prev[0]?.value)
  const prevPageViews = toNumber(prev[1]?.value)
  const prevActiveUsers = toNumber(prev[2]?.value)
  const prevEngagementDuration = toNumber(prev[3]?.value)
  const prevBounceRateRaw = toNumber(prev[4]?.value) * 100
  const prevEngagementRateRaw = toNumber(prev[5]?.value) * 100

  const avgEngagementTimeSeconds =
    activeUsers > 0 ? Math.round(engagementDuration / activeUsers) : 0
  const prevAvgEngagementSeconds =
    prevActiveUsers > 0 ? Math.round(prevEngagementDuration / prevActiveUsers) : 0

  return {
    totalVisitors,
    visitorsChange: percentDelta(totalVisitors, prevVisitors),
    totalPageViews,
    pageViewsChange: percentDelta(totalPageViews, prevPageViews),
    activeUsers,
    realtimeActiveUsers: realtimeUsers,
    avgEngagementTimeSeconds,
    engagementTimeChange: percentDelta(avgEngagementTimeSeconds, prevAvgEngagementSeconds),
    bounceRate: Number(bounceRateRaw.toFixed(1)),
    bounceRateChange: percentDelta(bounceRateRaw, prevBounceRateRaw),
    engagementRate: Number(engagementRateRaw.toFixed(1)),
    engagementRateChange: percentDelta(engagementRateRaw, prevEngagementRateRaw),
    sessions,
    newUsers,
  }
}

function maskPropertyId(id: string): string {
  if (id.length <= 4) return id
  return `${'•'.repeat(Math.max(0, id.length - 4))}${id.slice(-4)}`
}

export async function getGa4AnalyticsReport(options: {
  preset: AnalyticsPreset
  startDate?: string
  endDate?: string
  granularity?: AnalyticsGranularity
  forceRefresh?: boolean
}): Promise<AnalyticsPayload> {
  const status = getGa4ConfigStatus()
  if (!status.config) {
    return {
      configured: false,
      measurementId: status.measurementId,
      missingEnvVars: status.missingEnvVars,
      configIssue: status.configIssue,
      fetchedAt: new Date().toISOString(),
    }
  }

  const config = status.config
  const dateRange = resolveAnalyticsDateRange({
    preset: options.preset,
    startDate: options.startDate,
    endDate: options.endDate,
    granularity: options.granularity,
  })

  const cacheKey = `${config.propertyId}:${dateRange.startDate}:${dateRange.endDate}:${dateRange.granularity}`
  const now = Date.now()
  if (!options.forceRefresh) {
    const hit = reportCache.get(cacheKey)
    if (hit && hit.expiresAt > now) {
      return { ...hit.data, cached: true }
    }
  }

  const accessToken = await getGoogleAccessToken(config)

  const apiRanges = buildGa4ApiDateRanges(dateRange)
  const currentRange = apiRanges.current
  const previousRange = apiRanges.previous

  const overviewMetrics = [
    { name: 'totalUsers' },
    { name: 'screenPageViews' },
    { name: 'activeUsers' },
    { name: 'userEngagementDuration' },
    { name: 'bounceRate' },
    { name: 'engagementRate' },
    { name: 'sessions' },
    { name: 'newUsers' },
  ]

  const timeDimension =
    dateRange.granularity === 'monthly'
      ? 'yearMonth'
      : dateRange.granularity === 'weekly'
        ? 'yearWeek'
        : 'date'

  const safeRealtime = (payload: Record<string, unknown>) =>
    runGa4Endpoint(config, accessToken, 'runRealtimeReport', payload).then(
      (value) => ({ ok: true as const, value }),
      () => ({ ok: false as const, value: null })
    )

  // Run core reports in parallel; realtime queries are fault-isolated so they never break core analytics
  const [
    currentOverviewRes,
    previousOverviewRes,
    timeSeriesRes,
    topPagesRes,
    trafficRes,
    devicesRes,
    countriesRes,
    realtimeTotalsSettled,
    realtimeMinutesSettled,
    realtimeDevicesSettled,
    realtimeCountriesSettled,
    realtimePagesSettled,
    realtimeLocationsSettled,
    realtimeEventsSettled,
  ] = await Promise.all([
    runGa4Endpoint(config, accessToken, 'runReport', {
      dateRanges: currentRange,
      metrics: overviewMetrics,
    }),
    runGa4Endpoint(config, accessToken, 'runReport', {
      dateRanges: previousRange,
      metrics: overviewMetrics,
    }),
    runGa4Endpoint(config, accessToken, 'runReport', {
      dateRanges: currentRange,
      dimensions: [{ name: timeDimension }],
      metrics: [
        { name: 'totalUsers' },
        { name: 'activeUsers' },
        { name: 'screenPageViews' },
        { name: 'sessions' },
      ],
      orderBys: [{ dimension: { dimensionName: timeDimension }, desc: false }],
      limit: 120,
    }),
    runGa4Endpoint(config, accessToken, 'runReport', {
      dateRanges: currentRange,
      dimensions: [{ name: 'pageTitle' }, { name: 'pagePath' }],
      metrics: [
        { name: 'screenPageViews' },
        { name: 'totalUsers' },
        { name: 'averageSessionDuration' },
        { name: 'bounceRate' },
      ],
      orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
      limit: 12,
    }),
    runGa4Endpoint(config, accessToken, 'runReport', {
      dateRanges: currentRange,
      dimensions: [
        { name: 'sessionDefaultChannelGroup' },
        { name: 'sessionSourceMedium' },
      ],
      metrics: [
        { name: 'sessions' },
        { name: 'totalUsers' },
        { name: 'engagementRate' },
      ],
      orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
      limit: 8,
    }),
    runGa4Endpoint(config, accessToken, 'runReport', {
      dateRanges: currentRange,
      dimensions: [{ name: 'deviceCategory' }],
      metrics: [
        { name: 'totalUsers' },
        { name: 'sessions' },
        { name: 'screenPageViews' },
      ],
      orderBys: [{ metric: { metricName: 'totalUsers' }, desc: true }],
      limit: 6,
    }),
    runGa4Endpoint(config, accessToken, 'runReport', {
      dateRanges: currentRange,
      dimensions: [{ name: 'country' }, { name: 'countryId' }],
      metrics: [
        { name: 'totalUsers' },
        { name: 'sessions' },
        { name: 'screenPageViews' },
      ],
      orderBys: [{ metric: { metricName: 'totalUsers' }, desc: true }],
      limit: 10,
    }),
    // Zero-dimension realtime query returns the TRUE deduplicated total active users & page views
    safeRealtime({
      metrics: [{ name: 'activeUsers' }, { name: 'screenPageViews' }],
    }),
    safeRealtime({
      dimensions: [{ name: 'minutesAgo' }],
      metrics: [{ name: 'activeUsers' }, { name: 'screenPageViews' }],
      limit: 30,
    }),
    safeRealtime({
      dimensions: [{ name: 'deviceCategory' }],
      metrics: [{ name: 'activeUsers' }, { name: 'screenPageViews' }],
      limit: 6,
    }),
    safeRealtime({
      dimensions: [{ name: 'country' }, { name: 'countryId' }],
      metrics: [{ name: 'activeUsers' }, { name: 'screenPageViews' }],
      limit: 10,
    }),
    safeRealtime({
      dimensions: [{ name: 'unifiedScreenName' }],
      metrics: [{ name: 'activeUsers' }, { name: 'screenPageViews' }],
      limit: 10,
    }),
    safeRealtime({
      dimensions: [{ name: 'city' }, { name: 'country' }, { name: 'deviceCategory' }],
      metrics: [{ name: 'activeUsers' }, { name: 'screenPageViews' }],
      limit: 8,
    }),
    safeRealtime({
      dimensions: [{ name: 'eventName' }],
      metrics: [{ name: 'eventCount' }],
      limit: 8,
    }),
  ])

  const propertyTimeZone = currentOverviewRes.metadata?.timeZone
  const resolvedDateRange =
    propertyTimeZone && dateRange.preset !== 'custom'
      ? resolveAnalyticsDateRange({
          preset: dateRange.preset,
          granularity: dateRange.granularity,
          timeZone: propertyTimeZone,
        })
      : dateRange

  // Parse Realtime
  let realtimeActivity: AnalyticsRealtimeActivity = {
    available: false,
    activeUsers30m: 0,
    pageViews30m: 0,
    minuteSeries: [],
    devices: [],
    countries: [],
    events: [],
    topActivePages: [],
    recentLocations: [],
  }

  if (realtimeTotalsSettled.ok || realtimePagesSettled.ok) {
    const rtTotalRow = realtimeTotalsSettled.value?.rows?.[0]?.metricValues
    const rtPageRows = realtimePagesSettled.value?.rows ?? []
    const topActivePages = rtPageRows.map((row) => ({
      title: row.dimensionValues?.[0]?.value || '(Untitled page)',
      activeUsers: toNumber(row.metricValues?.[0]?.value),
      views: toNumber(row.metricValues?.[1]?.value),
    }))

    // Always prefer the zero-dimension deduplicated count so 1 user visiting 5 pages counts as 1, not 5
    const activeUsers30m = rtTotalRow
      ? toNumber(rtTotalRow[0]?.value)
      : topActivePages.reduce((max, p) => Math.max(max, p.activeUsers), 0)
    const pageViews30m = rtTotalRow
      ? toNumber(rtTotalRow[1]?.value)
      : topActivePages.reduce((sum, p) => sum + p.views, 0)

    // Minute-by-minute series (29m ago -> Now)
    const minuteMap = new Map<number, { visitors: number; pageViews: number }>()
    for (const row of realtimeMinutesSettled.value?.rows ?? []) {
      const m = Number(row.dimensionValues?.[0]?.value)
      if (Number.isFinite(m) && m >= 0 && m <= 29) {
        minuteMap.set(m, {
          visitors: toNumber(row.metricValues?.[0]?.value),
          pageViews: toNumber(row.metricValues?.[1]?.value),
        })
      }
    }
    const minuteSeries: AnalyticsTimeSeriesPoint[] =
      minuteMap.size > 0
        ? Array.from({ length: 30 }, (_, idx) => {
            const minsAgo = 29 - idx
            const bucket = minuteMap.get(minsAgo)
            const visitors = bucket?.visitors ?? 0
            const pageViews = bucket?.pageViews ?? 0
            return {
              key: `m-${minsAgo}`,
              label: minsAgo === 0 ? 'Now' : `${minsAgo}m ago`,
              visitors,
              activeUsers: visitors,
              pageViews,
              sessions: visitors,
            }
          })
        : []

    // Live devices
    const rtDeviceRows = realtimeDevicesSettled.value?.rows ?? []
    const rtDeviceTotal = rtDeviceRows.reduce(
      (sum, r) => sum + toNumber(r.metricValues?.[0]?.value),
      0
    )
    const rtDevices: AnalyticsDeviceBreakdown[] = rtDeviceRows.map((row) => {
      const visitors = toNumber(row.metricValues?.[0]?.value)
      const rawDev = (row.dimensionValues?.[0]?.value || 'other').toLowerCase()
      const device = rawDev.charAt(0).toUpperCase() + rawDev.slice(1)
      return {
        device,
        visitors,
        sessions: visitors,
        pageViews: toNumber(row.metricValues?.[1]?.value),
        share:
          rtDeviceTotal > 0 ? Number(((visitors / rtDeviceTotal) * 100).toFixed(1)) : 0,
      }
    })

    // Live countries
    const rtCountryRows = realtimeCountriesSettled.value?.rows ?? []
    const rtCountryTotal = rtCountryRows.reduce(
      (sum, r) => sum + toNumber(r.metricValues?.[0]?.value),
      0
    )
    const rtCountries: AnalyticsCountryMetric[] = rtCountryRows.map((row) => {
      const visitors = toNumber(row.metricValues?.[0]?.value)
      return {
        country: row.dimensionValues?.[0]?.value || 'Unknown',
        countryCode: row.dimensionValues?.[1]?.value || '--',
        visitors,
        sessions: visitors,
        pageViews: toNumber(row.metricValues?.[1]?.value),
        share:
          rtCountryTotal > 0 ? Number(((visitors / rtCountryTotal) * 100).toFixed(1)) : 0,
      }
    })

    // Live locations with city + country + device + views
    const recentLocations =
      realtimeLocationsSettled.ok && realtimeLocationsSettled.value
        ? (realtimeLocationsSettled.value.rows ?? []).map((row) => {
            const rawCity = (row.dimensionValues?.[0]?.value || '').trim()
            const city =
              rawCity && rawCity !== '(not set)' ? rawCity : undefined
            return {
              city,
              country: row.dimensionValues?.[1]?.value || 'Unknown',
              device: row.dimensionValues?.[2]?.value || 'desktop',
              activeUsers: toNumber(row.metricValues?.[0]?.value),
              views: toNumber(row.metricValues?.[1]?.value),
            }
          })
        : []

    // Live events
    const events =
      realtimeEventsSettled.ok && realtimeEventsSettled.value
        ? (realtimeEventsSettled.value.rows ?? []).map((row) => ({
            name: row.dimensionValues?.[0]?.value || 'event',
            count: toNumber(row.metricValues?.[0]?.value),
          }))
        : []

    realtimeActivity = {
      available: true,
      activeUsers30m,
      pageViews30m,
      minuteSeries,
      devices: rtDevices,
      countries: rtCountries,
      events,
      topActivePages,
      recentLocations,
    }
  }

  const overview = parseOverview(
    currentOverviewRes,
    previousOverviewRes,
    realtimeActivity.available ? realtimeActivity.activeUsers30m : null
  )

  const timeSeries: AnalyticsTimeSeriesPoint[] = (timeSeriesRes.rows ?? []).map((row) => {
    const key = row.dimensionValues?.[0]?.value || ''
    return {
      key,
      label: formatTimeSeriesLabel(key, dateRange.granularity),
      visitors: toNumber(row.metricValues?.[0]?.value),
      activeUsers: toNumber(row.metricValues?.[1]?.value),
      pageViews: toNumber(row.metricValues?.[2]?.value),
      sessions: toNumber(row.metricValues?.[3]?.value),
    }
  })

  const topPages: AnalyticsTopPage[] = (topPagesRes.rows ?? []).map((row) => ({
    title: row.dimensionValues?.[0]?.value || '(Untitled)',
    path: row.dimensionValues?.[1]?.value || '/',
    views: toNumber(row.metricValues?.[0]?.value),
    visitors: toNumber(row.metricValues?.[1]?.value),
    avgDurationSeconds: Math.round(toNumber(row.metricValues?.[2]?.value)),
    bounceRate: Number((toNumber(row.metricValues?.[3]?.value) * 100).toFixed(1)),
  }))

  const totalTrafficSessions = (trafficRes.rows ?? []).reduce(
    (sum, r) => sum + toNumber(r.metricValues?.[0]?.value),
    0
  )
  const trafficSources: AnalyticsTrafficSource[] = (trafficRes.rows ?? []).map((row) => {
    const sessions = toNumber(row.metricValues?.[0]?.value)
    return {
      channel: row.dimensionValues?.[0]?.value || 'Direct',
      sourceMedium: row.dimensionValues?.[1]?.value || '(direct) / (none)',
      sessions,
      visitors: toNumber(row.metricValues?.[1]?.value),
      engagementRate: Number((toNumber(row.metricValues?.[2]?.value) * 100).toFixed(1)),
      share:
        totalTrafficSessions > 0
          ? Number(((sessions / totalTrafficSessions) * 100).toFixed(1))
          : 0,
    }
  })

  const totalDeviceUsers = (devicesRes.rows ?? []).reduce(
    (sum, r) => sum + toNumber(r.metricValues?.[0]?.value),
    0
  )
  const devices: AnalyticsDeviceBreakdown[] = (devicesRes.rows ?? []).map((row) => {
    const visitors = toNumber(row.metricValues?.[0]?.value)
    const rawDev = (row.dimensionValues?.[0]?.value || 'other').toLowerCase()
    const device = rawDev.charAt(0).toUpperCase() + rawDev.slice(1)
    return {
      device,
      visitors,
      sessions: toNumber(row.metricValues?.[1]?.value),
      pageViews: toNumber(row.metricValues?.[2]?.value),
      share:
        totalDeviceUsers > 0
          ? Number(((visitors / totalDeviceUsers) * 100).toFixed(1))
          : 0,
    }
  })

  const totalCountryUsers = (countriesRes.rows ?? []).reduce(
    (sum, r) => sum + toNumber(r.metricValues?.[0]?.value),
    0
  )
  const countries: AnalyticsCountryMetric[] = (countriesRes.rows ?? []).map((row) => {
    const visitors = toNumber(row.metricValues?.[0]?.value)
    return {
      country: row.dimensionValues?.[0]?.value || 'Unknown',
      countryCode: row.dimensionValues?.[1]?.value || '--',
      visitors,
      sessions: toNumber(row.metricValues?.[1]?.value),
      pageViews: toNumber(row.metricValues?.[2]?.value),
      share:
        totalCountryUsers > 0
          ? Number(((visitors / totalCountryUsers) * 100).toFixed(1))
          : 0,
    }
  })

  const result: AnalyticsReportData = {
    configured: true,
    measurementId: config.measurementId,
    propertyIdMasked: maskPropertyId(config.propertyId),
    propertyTimeZone,
    dateRange: resolvedDateRange,
    fetchedAt: new Date().toISOString(),
    cached: false,
    overview,
    timeSeries,
    trafficSources,
    devices,
    countries,
    topPages,
    realtimeActivity,
  }

  if (reportCache.size >= REPORT_CACHE_MAX_ENTRIES) {
    const firstKey = reportCache.keys().next().value
    if (firstKey) reportCache.delete(firstKey)
  }
  reportCache.set(cacheKey, {
    data: result,
    expiresAt: now + REPORT_CACHE_TTL_MS,
  })

  return result
}
