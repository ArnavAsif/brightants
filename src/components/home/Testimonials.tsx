'use client'

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { cmsField, cmsSection } from '@/lib/cms-attrs'
import { DEFAULT_TESTIMONIALS, parseTestimonialsList } from '@/lib/cms-structured'

const AUTO_ADVANCE_MS = 5000

function BorderProgress({
  color,
  gradEnd,
  durationMs,
}: {
  color: string
  gradEnd: string
  durationMs: number
}) {
  const svgRef = useRef<SVGSVGElement>(null)
  const gradId = useId()
  const [size, setSize] = useState({ w: 0, h: 0 })

  useLayoutEffect(() => {
    const el = svgRef.current
    if (!el) return

    const update = () => {
      const rect = el.getBoundingClientRect()
      const w = Math.round(rect.width)
      const h = Math.round(rect.height)
      setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }))
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <svg
      ref={svgRef}
      className="pointer-events-none absolute inset-0 w-full h-full"
      viewBox={size.w > 0 && size.h > 0 ? `0 0 ${size.w} ${size.h}` : undefined}
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor={gradEnd} />
        </linearGradient>
      </defs>
      {size.w > 2 && size.h > 2 && (
        <motion.rect
          x={1}
          y={1}
          width={size.w - 2}
          height={size.h - 2}
          rx={15}
          ry={15}
          stroke={`url(#${gradId})`}
          strokeWidth={2}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: durationMs / 1000, ease: 'linear' }}
        />
      )}
    </svg>
  )
}

const ACCENT_PALETTE = [
  { color: '#1A56C8', gradEnd: '#4A7DE8' },
  { color: '#E8231A', gradEnd: '#F04840' },
]

function makeInitials(name: string, fallback: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return fallback
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function Testimonials({ cms = {} }: { cms?: Record<string, string> }) {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { amount: 0.25 })
  const [active, setActive] = useState(0)
  const [liveOverrides, setLiveOverrides] = useState<Record<string, string>>({})

  useEffect(() => {
    const onLiveField = (e: Event) => {
      const detail = (e as CustomEvent<{ page?: string; field?: string; value?: string }>).detail
      if (!detail || detail.page !== 'home' || typeof detail.field !== 'string' || typeof detail.value !== 'string') {
        return
      }
      setLiveOverrides((prev) => ({ ...prev, [detail.field!]: detail.value! }))
    }
    window.addEventListener('cms-live-field', onLiveField)
    return () => window.removeEventListener('cms-live-field', onLiveField)
  }, [])

  const effectiveCms = { ...cms, ...liveOverrides }

  const eyebrow = effectiveCms['testimonials.eyebrow'] || 'Client feedback'
  const headingPrefix = effectiveCms['testimonials.heading_prefix'] || 'What our clients'
  const headingAccent = effectiveCms['testimonials.heading_accent'] || 'say.'

  // Build fallback with any legacy t1..t4 overrides if structured items aren't saved yet
  const legacyFallback = DEFAULT_TESTIMONIALS.map((item, idx) => {
    const n = idx + 1
    return {
      ...item,
      quote: effectiveCms[`testimonials.t${n}_quote`] || item.quote,
      author: effectiveCms[`testimonials.t${n}_author`] || item.author,
      role: effectiveCms[`testimonials.t${n}_role`] || item.role,
    }
  })

  const parsedItems = parseTestimonialsList(
    effectiveCms['testimonials.items'],
    legacyFallback
  )

  const testimonials = parsedItems.map((item, idx) => {
    const accent = ACCENT_PALETTE[idx % ACCENT_PALETTE.length]
    return {
      ...item,
      initials: makeInitials(item.author, 'BA'),
      color: accent.color,
      gradEnd: accent.gradEnd,
    }
  })

  const safeActive = active < testimonials.length ? active : 0
  const t = testimonials[safeActive]

  useEffect(() => {
    if (!isInView || testimonials.length <= 1) return

    const timer = window.setTimeout(() => {
      setActive((prev) => (prev + 1) % testimonials.length)
    }, AUTO_ADVANCE_MS)

    return () => window.clearTimeout(timer)
  }, [safeActive, isInView, testimonials.length])

  return (
    <section
      ref={sectionRef}
      {...cmsSection('home', 'testimonials', 'Client Testimonials')}
      className="section bg-[#201f23] relative overflow-hidden"
    >
      {/* Decorative orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-[0.06]" style={{ background: 'radial-gradient(circle, #1A56C8, transparent)' }} aria-hidden />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full pointer-events-none opacity-[0.06]" style={{ background: 'radial-gradient(circle, #E8231A, transparent)' }} aria-hidden />

      <div className="container-site">

        {/* Section header — left aligned */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 md:mb-16"
        >
          <span
            className="type-label block mb-4"
            {...cmsField('home', 'testimonials', 'eyebrow', 'text', 'Section Eyebrow')}
          >
            {eyebrow}
          </span>
          <h2 className="type-section-title text-white">
            <span {...cmsField('home', 'testimonials', 'heading_prefix', 'text', 'Heading — Main')}>
              {headingPrefix}
            </span>{' '}
            <span
              style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              {...cmsField('home', 'testimonials', 'heading_accent', 'text', 'Heading — Gradient Word')}
            >
              {headingAccent}
            </span>
          </h2>
        </motion.div>

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* ── Left: large bare quote, no card container ── */}
          <div className="lg:col-span-7">
            {/* Giant decorative opening mark */}
            <div
              className="font-heading font-black leading-none select-none mb-2 text-[80px] md:text-[112px] lg:text-[136px]"
              style={{
                lineHeight: 0.8,
                background: 'linear-gradient(135deg, #1A56C8, #E8231A)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                opacity: 0.22,
              }}
              aria-hidden
            >
              &ldquo;
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${safeActive}-${t.id}`}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                {...cmsField('home', 'testimonials', 'items', 'testimonials_list', 'Testimonials List')}
              >
                {/* Quote — large, no border, no bg */}
                <p
                  className="font-heading font-semibold text-white leading-snug text-[22px] md:text-[28px] lg:text-[36px]"
                  style={{ letterSpacing: '-0.025em', lineHeight: 1.32 }}
                >
                  {t.quote}
                </p>

                {/* Author — bare, below quote */}
                <div className="mt-10 flex items-center gap-4">
                  <div
                    className="rounded-full flex-shrink-0 flex items-center justify-center font-heading font-bold text-white text-[14px] overflow-hidden"
                    style={{
                      width: 52, height: 52,
                      background: `linear-gradient(135deg, ${t.color}, ${t.gradEnd})`,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {t.avatar ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={t.avatar}
                        alt={t.author}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      t.initials
                    )}
                  </div>
                  <div>
                    <p
                      className="font-heading font-semibold text-white text-[16px] sm:text-[18px]"
                      style={{ letterSpacing: '-0.01em' }}
                    >
                      {t.author}
                    </p>
                    <p
                      className="text-[14px] mt-0.5"
                      style={{ color: '#8E8C9E' }}
                    >
                      {t.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Right: stacked persona cards ── */}
          <div
            className="lg:col-span-5 flex flex-col gap-3"
            {...cmsField('home', 'testimonials', 'items', 'testimonials_list', 'Testimonials List')}
          >
            {testimonials.map((item, i) => {
              const isActive = i === safeActive
              return (
                <motion.button
                  type="button"
                  key={item.id || i}
                  onClick={() => setActive(i)}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full text-left rounded-2xl transition-colors duration-300 overflow-hidden group relative"
                  style={{
                    background: '#252329',
                    boxShadow: isActive
                      ? `inset 0 0 0 1px ${item.color}38`
                      : 'inset 0 0 0 1px rgba(255,255,255,0.07)',
                    padding: isActive ? '1.25rem 1.375rem' : '1rem 1.375rem',
                  }}
                >
                  {/* Full-perimeter border progress — starts from top and wraps all around */}
                  {isActive && isInView && testimonials.length > 1 && (
                    <BorderProgress
                      key={`progress-${safeActive}`}
                      color={item.color}
                      gradEnd={item.gradEnd}
                      durationMs={AUTO_ADVANCE_MS}
                    />
                  )}

                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div
                      className="flex-shrink-0 rounded-full flex items-center justify-center font-heading font-bold text-white transition-all duration-300 text-[14px] overflow-hidden"
                      style={{
                        width: isActive ? 44 : 38,
                        height: isActive ? 44 : 38,
                        background: isActive
                          ? `linear-gradient(135deg, ${item.color}, ${item.gradEnd})`
                          : 'rgba(255,255,255,0.07)',
                        letterSpacing: '0.03em',
                        color: isActive ? '#fff' : '#6A6878',
                      }}
                    >
                      {item.avatar ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={item.avatar}
                          alt={item.author}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        item.initials
                      )}
                    </div>

                    {/* Name + role */}
                    <div className="flex-1 min-w-0">
                      <p
                        className="font-heading font-semibold leading-tight transition-colors duration-200 truncate text-[16px]"
                        style={{ color: isActive ? '#F0EFFF' : '#A8A6B8', letterSpacing: '-0.01em' }}
                      >
                        {item.author}
                      </p>
                      <p
                        className="text-[14px] mt-0.5 truncate"
                        style={{ color: isActive ? '#8E8C9E' : '#6A6878' }}
                      >
                        {item.role}
                      </p>
                    </div>

                    {/* Active pip */}
                    <div
                      className="flex-shrink-0 w-2 h-2 rounded-full transition-all duration-300"
                      style={{
                        background: isActive
                          ? `linear-gradient(135deg, ${item.color}, ${item.gradEnd})`
                          : 'rgba(255,255,255,0.1)',
                        transform: isActive ? 'scale(1)' : 'scale(0.6)',
                      }}
                    />
                  </div>

                  {/* Preview snippet — only on inactive cards */}
                  {!isActive && (
                    <p
                      className="text-[14px] leading-relaxed mt-2.5 line-clamp-2"
                      style={{ color: '#7A7888' }}
                    >
                      {item.quote}
                    </p>
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
