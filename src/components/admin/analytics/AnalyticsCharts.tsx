'use client'

import { useMemo, useState } from 'react'
import type {
  AnalyticsDeviceBreakdown,
  AnalyticsGranularity,
  AnalyticsTimeSeriesPoint,
} from '@/types/analytics'
import { cn } from '@/lib/utils'

function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 10_000) return `${(n / 1_000).toFixed(0)}k`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`
  return String(n)
}

/* ─── Visitors & Page Views Area Chart ────────────────────── */

type MetricMode = 'both' | 'visitors' | 'pageViews'

export function TimeSeriesAreaChart({
  points,
  granularity,
  onGranularityChange,
  disabled,
  title = 'Visitors & Page Views Over Time',
  subtitle = 'Track audience growth and content engagement across your selected period',
  badge,
  hideGranularity = false,
}: {
  points: AnalyticsTimeSeriesPoint[]
  granularity: AnalyticsGranularity
  onGranularityChange: (g: AnalyticsGranularity) => void
  disabled?: boolean
  title?: string
  subtitle?: string
  badge?: React.ReactNode
  hideGranularity?: boolean
}) {
  const [metricMode, setMetricMode] = useState<MetricMode>('both')
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)

  const W = 720
  const H = 260
  const padL = 46
  const padR = 18
  const padT = 18
  const padB = 34
  const plotW = W - padL - padR
  const plotH = H - padT - padB

  const { maxVal, yTicks, visitorCoords, viewCoords } = useMemo(() => {
    const vals: number[] = []
    for (const p of points) {
      if (metricMode !== 'pageViews') vals.push(p.visitors)
      if (metricMode !== 'visitors') vals.push(p.pageViews)
    }
    const rawMax = Math.max(4, ...vals)
    // Round up cleanly for gridlines
    const step = Math.pow(10, Math.floor(Math.log10(rawMax)))
    const niceMax = Math.ceil(rawMax / step) * step
    const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(niceMax * f))

    const count = points.length
    const xAt = (i: number) =>
      count <= 1 ? padL + plotW / 2 : padL + (i / (count - 1)) * plotW
    const yAt = (v: number) => padT + plotH - (v / niceMax) * plotH

    return {
      maxVal: niceMax,
      yTicks: ticks,
      visitorCoords: points.map((p, i) => ({ x: xAt(i), y: yAt(p.visitors) })),
      viewCoords: points.map((p, i) => ({ x: xAt(i), y: yAt(p.pageViews) })),
    }
  }, [points, metricMode, plotH, plotW])

  const buildLinePath = (coords: Array<{ x: number; y: number }>) => {
    if (coords.length === 0) return ''
    if (coords.length === 1) {
      return `M ${coords[0].x} ${coords[0].y} L ${coords[0].x + 0.1} ${coords[0].y}`
    }
    return coords
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
      .join(' ')
  }

  const buildAreaPath = (coords: Array<{ x: number; y: number }>) => {
    if (coords.length < 2) return ''
    const baseY = padT + plotH
    return `${buildLinePath(coords)} L ${coords[coords.length - 1].x.toFixed(1)} ${baseY} L ${coords[0].x.toFixed(1)} ${baseY} Z`
  }

  const xLabelIndices = useMemo(() => {
    if (points.length <= 7) return points.map((_, i) => i)
    const step = Math.ceil(points.length / 6)
    const idxs: number[] = []
    for (let i = 0; i < points.length; i += step) idxs.push(i)
    if (idxs[idxs.length - 1] !== points.length - 1) {
      idxs.push(points.length - 1)
    }
    return idxs
  }, [points])

  const activePoint =
    hoverIndex !== null && points[hoverIndex] ? points[hoverIndex] : null
  const activeX =
    hoverIndex !== null && visitorCoords[hoverIndex]
      ? visitorCoords[hoverIndex].x
      : null

  return (
    <div>
      {/* Chart Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-heading font-semibold text-sm text-text">
              {title}
            </h2>
            {badge}
          </div>
          <p className="text-xs text-[#8E8C9E] mt-0.5">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Metric Filter */}
          <div className="inline-flex rounded-lg bg-[#18171b] border border-white/[0.08] p-0.5">
            {(
              [
                { id: 'both', label: 'Both' },
                { id: 'visitors', label: 'Visitors' },
                { id: 'pageViews', label: 'Page Views' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMetricMode(m.id)}
                className={cn(
                  'px-2.5 py-1 rounded-md text-xs font-medium transition-colors',
                  metricMode === m.id
                    ? 'bg-card text-text shadow-sm'
                    : 'text-[#8E8C9E] hover:text-text'
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Granularity Toggle */}
          {!hideGranularity && (
            <div className="inline-flex rounded-lg bg-[#18171b] border border-white/[0.08] p-0.5">
              {(
                [
                  { id: 'daily', label: 'Daily' },
                  { id: 'weekly', label: 'Weekly' },
                  { id: 'monthly', label: 'Monthly' },
                ] as const
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => onGranularityChange(g.id)}
                  className={cn(
                    'px-2.5 py-1 rounded-md text-xs font-medium transition-colors disabled:opacity-50',
                    granularity === g.id
                      ? 'bg-blue/25 text-blue-pale border border-blue-light/30'
                      : 'text-[#8E8C9E] hover:text-text border border-transparent'
                  )}
                >
                  {g.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between gap-4 px-5 pt-4">
        <div className="flex items-center gap-4 text-xs text-text-secondary">
          {metricMode !== 'pageViews' && (
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#4A7DE8]" />
              Visitors
            </span>
          )}
          {metricMode !== 'visitors' && (
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#F04840]" />
              Page Views
            </span>
          )}
        </div>
        {activePoint && (
          <div className="flex items-center gap-3 text-xs tabular-nums">
            <span className="font-medium text-text">{activePoint.label}</span>
            <span className="text-blue-pale">
              {activePoint.visitors.toLocaleString()} visitors
            </span>
            <span className="text-red-pale">
              {activePoint.pageViews.toLocaleString()} views
            </span>
          </div>
        )}
      </div>

      {/* SVG Plot */}
      <div className="px-3 pb-4 pt-2">
        {points.length === 0 ? (
          <div className="h-[240px] flex items-center justify-center text-center px-4">
            <div>
              <p className="text-sm font-medium text-text">
                No trend data recorded for this period
              </p>
              <p className="text-xs text-[#8E8C9E] mt-1">
                Try expanding the date range or wait for GA4 events to process.
              </p>
            </div>
          </div>
        ) : (
          <div className="relative w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full h-auto min-w-[420px] select-none"
              role="img"
              aria-label="Visitors and Page Views over time chart"
              onMouseLeave={() => setHoverIndex(null)}
            >
              <defs>
                <linearGradient id="ga-blue-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4A7DE8" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#4A7DE8" stopOpacity="0.01" />
                </linearGradient>
                <linearGradient id="ga-red-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F04840" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#F04840" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {/* Horizontal Gridlines & Y-axis labels */}
              {yTicks.map((tick) => {
                const y = padT + plotH - (tick / maxVal) * plotH
                return (
                  <g key={tick}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={W - padR}
                      y2={y}
                      stroke="rgba(255,255,255,0.06)"
                      strokeDasharray={tick === 0 ? undefined : '3 3'}
                    />
                    <text
                      x={padL - 10}
                      y={y + 4}
                      textAnchor="end"
                      fill="#7A7888"
                      fontSize="11"
                    >
                      {formatCompact(tick)}
                    </text>
                  </g>
                )
              })}

              {/* X-axis Labels */}
              {xLabelIndices.map((idx) => {
                const pt = visitorCoords[idx]
                if (!pt) return null
                return (
                  <text
                    key={idx}
                    x={pt.x}
                    y={H - 10}
                    textAnchor="middle"
                    fill="#7A7888"
                    fontSize="11"
                  >
                    {points[idx]?.label}
                  </text>
                )
              })}

              {/* Page Views Series */}
              {metricMode !== 'visitors' && (
                <>
                  <path d={buildAreaPath(viewCoords)} fill="url(#ga-red-area)" />
                  <path
                    d={buildLinePath(viewCoords)}
                    fill="none"
                    stroke="#F04840"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </>
              )}

              {/* Visitors Series */}
              {metricMode !== 'pageViews' && (
                <>
                  <path
                    d={buildAreaPath(visitorCoords)}
                    fill="url(#ga-blue-area)"
                  />
                  <path
                    d={buildLinePath(visitorCoords)}
                    fill="none"
                    stroke="#4A7DE8"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </>
              )}

              {/* Hover Crosshair & Highlight Dots */}
              {activeX !== null && hoverIndex !== null && (
                <g>
                  <line
                    x1={activeX}
                    y1={padT}
                    x2={activeX}
                    y2={padT + plotH}
                    stroke="rgba(255,255,255,0.18)"
                    strokeDasharray="3 3"
                  />
                  {metricMode !== 'visitors' && viewCoords[hoverIndex] && (
                    <circle
                      cx={viewCoords[hoverIndex].x}
                      cy={viewCoords[hoverIndex].y}
                      r="4.5"
                      fill="#F04840"
                      stroke="#1a191c"
                      strokeWidth="2"
                    />
                  )}
                  {metricMode !== 'pageViews' && visitorCoords[hoverIndex] && (
                    <circle
                      cx={visitorCoords[hoverIndex].x}
                      cy={visitorCoords[hoverIndex].y}
                      r="4.5"
                      fill="#4A7DE8"
                      stroke="#1a191c"
                      strokeWidth="2"
                    />
                  )}
                </g>
              )}

              {/* Invisible interactive hit columns */}
              {points.map((pt, i) => {
                const x = visitorCoords[i]?.x ?? 0
                const colW = points.length > 1 ? plotW / (points.length - 1) : plotW
                return (
                  <rect
                    key={pt.key || i}
                    x={Math.max(padL, x - colW / 2)}
                    y={padT}
                    width={colW}
                    height={plotH}
                    fill="transparent"
                    onMouseEnter={() => setHoverIndex(i)}
                  />
                )
              })}
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}

/* ─── Device Breakdown Donut Chart ────────────────────────── */

const DEVICE_COLORS: Record<string, { stroke: string; badge: string }> = {
  Desktop: { stroke: '#4A7DE8', badge: 'bg-[#4A7DE8]' },
  Mobile: { stroke: '#F04840', badge: 'bg-[#F04840]' },
  Tablet: { stroke: '#10B981', badge: 'bg-emerald-400' },
  Other: { stroke: '#A8A6B8', badge: 'bg-[#A8A6B8]' },
}

export function DeviceDonutChart({
  devices,
  badge,
  centerLabel = 'Total Visitors',
}: {
  devices: AnalyticsDeviceBreakdown[]
  badge?: React.ReactNode
  centerLabel?: string
}) {
  const [activeDevice, setActiveDevice] = useState<string | null>(null)
  const totalVisitors = devices.reduce((sum, d) => sum + d.visitors, 0)

  const radius = 58
  const circumference = 2 * Math.PI * radius

  const segments = useMemo(() => {
    return devices.reduce<
      Array<
        AnalyticsDeviceBreakdown & {
          dashLen: number
          dashOffset: number
          stroke: string
          badge: string
          _endRatio: number
        }
      >
    >((acc, item) => {
      const startRatio = acc.length > 0 ? acc[acc.length - 1]._endRatio : 0
      const pct = totalVisitors > 0 ? item.visitors / totalVisitors : 0
      const dashLen = pct * circumference
      const dashOffset = -startRatio * circumference
      const palette = DEVICE_COLORS[item.device] ?? DEVICE_COLORS.Other
      acc.push({
        ...item,
        dashLen,
        dashOffset,
        stroke: palette.stroke,
        badge: palette.badge,
        _endRatio: startRatio + pct,
      })
      return acc
    }, [])
  }, [devices, totalVisitors, circumference])

  const highlighted = activeDevice
    ? segments.find((s) => s.device === activeDevice)
    : null

  return (
    <div className="p-5 flex flex-col justify-between h-full">
      <div className="mb-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-heading font-semibold text-sm text-text">
            Device Breakdown
          </h2>
          {badge}
        </div>
        <p className="text-xs text-[#8E8C9E] mt-0.5">
          Visitors by Desktop, Mobile &amp; Tablet
        </p>
      </div>

      {devices.length === 0 || totalVisitors === 0 ? (
        <div className="py-12 text-center text-xs text-[#8E8C9E]">
          No device breakdown data available yet.
        </div>
      ) : (
        <div className="flex flex-col items-center gap-6">
          {/* Donut SVG */}
          <div className="relative size-40 flex items-center justify-center">
            <svg
              viewBox="0 0 150 150"
              className="size-40 -rotate-90"
              role="img"
              aria-label="Device breakdown donut chart"
            >
              <circle
                cx="75"
                cy="75"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="16"
              />
              {segments.map((seg) => (
                <circle
                  key={seg.device}
                  cx="75"
                  cy="75"
                  r={radius}
                  fill="none"
                  stroke={seg.stroke}
                  strokeWidth={activeDevice === seg.device ? '19' : '16'}
                  strokeDasharray={`${Math.max(0, seg.dashLen - 1.5)} ${circumference}`}
                  strokeDashoffset={seg.dashOffset}
                  strokeLinecap="butt"
                  className="transition-all duration-300"
                  onMouseEnter={() => setActiveDevice(seg.device)}
                  onMouseLeave={() => setActiveDevice(null)}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-2xl font-heading font-bold text-text tabular-nums">
                {highlighted
                  ? `${highlighted.share}%`
                  : formatCompact(totalVisitors)}
              </span>
              <span className="text-[11px] text-[#8E8C9E]">
                {highlighted ? highlighted.device : centerLabel}
              </span>
            </div>
          </div>

          {/* Breakdown Rows */}
          <div className="w-full space-y-2.5">
            {segments.map((seg) => (
              <div
                key={seg.device}
                onMouseEnter={() => setActiveDevice(seg.device)}
                onMouseLeave={() => setActiveDevice(null)}
                className={cn(
                  'flex items-center justify-between gap-3 px-3 py-2 rounded-lg border transition-colors',
                  activeDevice === seg.device
                    ? 'bg-card border-white/[0.15]'
                    : 'bg-card/50 border-white/[0.06]'
                )}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={cn('size-2.5 rounded-full shrink-0', seg.badge)} />
                  <span className="text-xs font-medium text-text truncate">
                    {seg.device}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0 tabular-nums">
                  <span className="text-xs text-[#8E8C9E]">
                    {seg.visitors.toLocaleString()}{' '}
                    {seg.visitors === 1 ? 'user' : 'users'}
                  </span>
                  <span className="text-xs font-semibold text-text w-11 text-right">
                    {seg.share}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
