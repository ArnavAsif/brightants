export type AnalyticsPreset = 'today' | '7d' | '30d' | '90d' | 'custom'
export type AnalyticsGranularity = 'daily' | 'weekly' | 'monthly'

export interface AnalyticsDateRange {
  preset: AnalyticsPreset
  startDate: string
  endDate: string
  previousStartDate: string
  previousEndDate: string
  granularity: AnalyticsGranularity
}

export interface AnalyticsOverviewMetrics {
  totalVisitors: number
  visitorsChange: number | null
  totalPageViews: number
  pageViewsChange: number | null
  activeUsers: number
  realtimeActiveUsers: number | null
  avgEngagementTimeSeconds: number
  engagementTimeChange: number | null
  bounceRate: number
  bounceRateChange: number | null
  engagementRate: number
  engagementRateChange: number | null
  sessions: number
  newUsers: number
}

export interface AnalyticsTimeSeriesPoint {
  key: string
  label: string
  visitors: number
  activeUsers: number
  pageViews: number
  sessions: number
}

export interface AnalyticsTrafficSource {
  channel: string
  sourceMedium: string
  sessions: number
  visitors: number
  engagementRate: number
  share: number
}

export interface AnalyticsDeviceBreakdown {
  device: string
  visitors: number
  sessions: number
  pageViews: number
  share: number
}

export interface AnalyticsCountryMetric {
  country: string
  countryCode: string
  visitors: number
  sessions: number
  pageViews: number
  share: number
}

export interface AnalyticsTopPage {
  title: string
  path: string
  views: number
  visitors: number
  avgDurationSeconds: number
  bounceRate: number
}

export interface AnalyticsRealtimeEvent {
  name: string
  count: number
}

export interface AnalyticsRealtimeActivity {
  available: boolean
  activeUsers30m: number
  pageViews30m: number
  minuteSeries: AnalyticsTimeSeriesPoint[]
  devices: AnalyticsDeviceBreakdown[]
  countries: AnalyticsCountryMetric[]
  events: AnalyticsRealtimeEvent[]
  topActivePages: Array<{
    title: string
    activeUsers: number
    views: number
  }>
  recentLocations: Array<{
    city?: string
    country: string
    device: string
    activeUsers: number
    views: number
  }>
}

export interface AnalyticsUnconfiguredResponse {
  configured: false
  measurementId: string | null
  missingEnvVars: string[]
  configIssue?: string
  fetchedAt: string
}

export interface AnalyticsReportData {
  configured: true
  measurementId: string | null
  propertyIdMasked: string
  propertyTimeZone?: string
  dateRange: AnalyticsDateRange
  fetchedAt: string
  cached: boolean
  overview: AnalyticsOverviewMetrics
  timeSeries: AnalyticsTimeSeriesPoint[]
  trafficSources: AnalyticsTrafficSource[]
  devices: AnalyticsDeviceBreakdown[]
  countries: AnalyticsCountryMetric[]
  topPages: AnalyticsTopPage[]
  realtimeActivity: AnalyticsRealtimeActivity
}

export type AnalyticsPayload = AnalyticsUnconfiguredResponse | AnalyticsReportData
