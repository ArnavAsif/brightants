import { NextRequest } from 'next/server'
import { z } from 'zod'
import { adminError, adminJson, requireAdminSession } from '@/lib/admin-api'
import { getGa4AnalyticsReport } from '@/lib/ga4-analytics'

export const dynamic = 'force-dynamic'

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/

function isValidCalendarDate(value: string): boolean {
  if (!DATE_REGEX.test(value)) return false
  const [y, m, d] = value.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d))
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  )
}

const querySchema = z
  .object({
    preset: z.enum(['today', '7d', '30d', '90d', 'custom']).default('30d'),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    granularity: z.enum(['daily', 'weekly', 'monthly']).optional(),
    refresh: z.enum(['0', '1', 'true', 'false']).optional(),
  })
  .superRefine((val, ctx) => {
    if (val.preset === 'custom') {
      if (!val.startDate || !val.endDate) {
        ctx.addIssue({
          code: 'custom',
          message: 'Both startDate and endDate are required for a custom range.',
        })
        return
      }
      if (!isValidCalendarDate(val.startDate) || !isValidCalendarDate(val.endDate)) {
        ctx.addIssue({
          code: 'custom',
          message: 'Dates must be valid YYYY-MM-DD calendar dates.',
        })
        return
      }
      if (val.startDate > val.endDate) {
        ctx.addIssue({
          code: 'custom',
          message: 'Start date must be on or before end date.',
        })
        return
      }
      const startMs = Date.parse(`${val.startDate}T00:00:00Z`)
      const endMs = Date.parse(`${val.endDate}T00:00:00Z`)
      const diffDays = Math.round((endMs - startMs) / 86_400_000) + 1
      if (diffDays > 366) {
        ctx.addIssue({
          code: 'custom',
          message: 'Custom date range cannot exceed 366 days.',
        })
      }
    }
  })

export async function GET(request: NextRequest) {
  const { response } = await requireAdminSession()
  if (response) return response

  const sp = request.nextUrl.searchParams
  const parsed = querySchema.safeParse({
    preset: sp.get('preset') ?? '30d',
    startDate: sp.get('startDate') ?? undefined,
    endDate: sp.get('endDate') ?? undefined,
    granularity: sp.get('granularity') ?? undefined,
    refresh: sp.get('refresh') ?? undefined,
  })

  if (!parsed.success) {
    return adminError(
      parsed.error.issues[0]?.message || 'Invalid analytics query parameters',
      400
    )
  }

  try {
    const { preset, startDate, endDate, granularity, refresh } = parsed.data
    const forceRefresh = refresh === '1' || refresh === 'true'

    const data = await getGa4AnalyticsReport({
      preset,
      startDate,
      endDate,
      granularity,
      forceRefresh,
    })

    return adminJson({ success: true, data })
  } catch (error) {
    console.error('[brightants] GA4 analytics API error:', error)
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to load Google Analytics report.'
    return adminError(message, 502)
  }
}
