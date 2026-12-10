'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PortfolioThumb } from '@/components/shared/AbstractArt'

interface WorkShowcaseGalleryProps {
  images: string[]
  title: string
  fallbackColors: string[]
  fallbackIndex: number
}

/**
 * Interactive viewport frame for a single showcase image:
 * - For tall full-page website screenshots: renders full-width inside a scrollable
 *   browser viewport. Hovering gently auto-scrolls top→bottom; scrolling manually
 *   with mouse wheel / touch immediately takes over native scroll control.
 * - For standard landscape/square images: displays cleanly centered and uncropped.
 */
function ScrollableShowcaseFrame({
  src,
  alt,
  label,
  onExpand,
  onPrev,
  onNext,
  showArrows = false,
}: {
  src: string
  alt: string
  label: string
  onExpand: () => void
  onPrev?: () => void
  onNext?: () => void
  showArrows?: boolean
}) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const rafRef = useRef<number | null>(null)
  const lastTimeRef = useRef<number>(0)
  const hoveredRef = useRef(false)
  const manualOverrideRef = useRef(false)

  const [isTall, setIsTall] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [scrollPercent, setScrollPercent] = useState(0)
  const [hoverScrollEnabled, setHoverScrollEnabled] = useState(true)

  const stopAutoScroll = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    lastTimeRef.current = 0
  }, [])

  const checkDimensions = useCallback(() => {
    const vp = viewportRef.current
    const img = imgRef.current
    if (!vp || !img || !img.naturalWidth || !img.naturalHeight) return
    const aspectRatio = img.naturalHeight / img.naturalWidth
    const tall = aspectRatio > 0.95 || vp.scrollHeight > vp.clientHeight + 40
    setIsTall(tall)
  }, [])

  // Detect tall images even when already cached before hydration + on resize
  useEffect(() => {
    const vp = viewportRef.current
    const img = imgRef.current
    if (!vp || !img || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => {
      checkDimensions()
    })
    ro.observe(vp)
    ro.observe(img)
    return () => {
      ro.disconnect()
      stopAutoScroll()
    }
  }, [checkDimensions, stopAutoScroll])

  const startAutoScrollDown = useCallback(() => {
    stopAutoScroll()
    const vp = viewportRef.current
    if (!vp || !hoverScrollEnabled) return

    const step = (ts: number) => {
      const el = viewportRef.current
      if (!el || !hoveredRef.current || manualOverrideRef.current) {
        stopAutoScroll()
        return
      }
      if (!lastTimeRef.current) lastTimeRef.current = ts
      const dt = Math.min(0.05, (ts - lastTimeRef.current) / 1000)
      lastTimeRef.current = ts

      const maxScroll = el.scrollHeight - el.clientHeight
      if (maxScroll <= 0 || el.scrollTop >= maxScroll - 1) {
        stopAutoScroll()
        return
      }

      // Comfortable readable glide speed (~145px/sec)
      el.scrollTop = Math.min(maxScroll, el.scrollTop + 145 * dt)
      rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)
  }, [hoverScrollEnabled, stopAutoScroll])

  const handleMouseEnter = () => {
    hoveredRef.current = true
    setIsHovered(true)
    if (isTall && hoverScrollEnabled && !manualOverrideRef.current) {
      startAutoScrollDown()
    }
  }

  const handleMouseLeave = () => {
    hoveredRef.current = false
    setIsHovered(false)
    stopAutoScroll()
    const vp = viewportRef.current
    if (vp && isTall && !manualOverrideRef.current && vp.scrollTop > 0) {
      vp.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleManualInteract = () => {
    if (!manualOverrideRef.current) {
      manualOverrideRef.current = true
      stopAutoScroll()
    }
  }

  const handleScroll = () => {
    const vp = viewportRef.current
    if (!vp) return
    const maxScroll = vp.scrollHeight - vp.clientHeight
    if (maxScroll <= 0) {
      setScrollPercent(0)
      return
    }
    setScrollPercent(Math.round((vp.scrollTop / maxScroll) * 100))
  }

  const scrollToTop = () => {
    stopAutoScroll()
    manualOverrideRef.current = false
    viewportRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div
      className="relative overflow-hidden border border-white/[0.08] bg-[#1a191c]"
      style={{
        borderRadius: '20px',
        boxShadow: '0 24px 64px rgba(0,0,0,0.42)',
      }}
    >
      {/* Subtle brand top accent line */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full"
        style={{
          background: 'linear-gradient(90deg, #1A56C8 0%, #4A7DE8 50%, #E8231A 100%)',
        }}
      />

      {/* Sleek Browser Chrome Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#151418] border-b border-white/[0.06]">
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center gap-1.5 flex-shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E8231A]/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]/75" />
          </span>
          <span
            className="text-xs font-medium text-[#A8A6B8] truncate"
            style={{ fontFamily: 'var(--font-figtree)' }}
          >
            {label}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {isTall && (
            <>
              <button
                type="button"
                onClick={() => {
                  const next = !hoverScrollEnabled
                  setHoverScrollEnabled(next)
                  manualOverrideRef.current = false
                  if (!next) stopAutoScroll()
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors"
                style={{
                  borderColor: hoverScrollEnabled
                    ? 'rgba(26,86,200,0.4)'
                    : 'rgba(255,255,255,0.1)',
                  backgroundColor: hoverScrollEnabled
                    ? 'rgba(26,86,200,0.14)'
                    : 'rgba(255,255,255,0.03)',
                  color: hoverScrollEnabled ? '#8AAFF0' : '#8E8C9E',
                  fontFamily: 'var(--font-figtree)',
                }}
                title="Toggle automatic hover scrolling"
              >
                <span>Hover scroll: {hoverScrollEnabled ? 'On' : 'Off'}</span>
              </button>

              {scrollPercent > 4 && (
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium text-[#D4D2E0] hover:text-white border border-white/[0.1] hover:border-white/[0.22] bg-white/[0.04] transition-colors"
                  style={{ fontFamily: 'var(--font-figtree)' }}
                >
                  ↑ Top
                </button>
              )}
            </>
          )}

          <button
            type="button"
            onClick={onExpand}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium text-[#D4D2E0] hover:text-white border border-white/[0.1] hover:border-white/[0.22] bg-white/[0.04] transition-colors"
            style={{ fontFamily: 'var(--font-figtree)' }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M15 3H21V9M9 21H3V15M21 3L14 10M3 21L10 14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Full view
          </button>
        </div>
      </div>

      {/* Scrollable Viewport Area */}
      <div className="relative group">
        <div
          ref={viewportRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onWheel={handleManualInteract}
          onTouchStart={handleManualInteract}
          onScroll={handleScroll}
          className="relative overflow-y-auto overflow-x-hidden bg-[#121115]"
          style={{
            height: isTall ? 'clamp(440px, 74vh, 740px)' : 'auto',
            maxHeight: isTall ? '740px' : '74vh',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              ref={imgRef}
              key={src}
              src={src}
              alt={alt}
              onLoad={checkDimensions}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-full h-auto block select-none"
            />
          </AnimatePresence>
        </div>

        {/* Bottom scroll hint & progress bar for tall full-page screenshots */}
        {isTall && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(to top, rgba(18,17,21,0.88), transparent)',
                opacity: scrollPercent > 94 ? 0 : 1,
              }}
            />

            <div
              className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 transition-opacity duration-300"
              style={{ opacity: isHovered || scrollPercent > 6 ? 0 : 1 }}
            >
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-white/95 bg-black/80 border border-white/[0.15] backdrop-blur-md shadow-lg whitespace-nowrap"
                style={{ fontFamily: 'var(--font-figtree)' }}
              >
                Hover or scroll to explore full page ↕
              </span>
            </div>

            {/* Subtle bottom scroll progress indicator */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.06]"
            >
              <div
                className="h-full transition-[width] duration-100"
                style={{
                  width: `${scrollPercent}%`,
                  background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
                }}
              />
            </div>
          </>
        )}

        {/* Prev / Next Slide Arrows */}
        {showArrows && onPrev && onNext && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={onPrev}
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-white border border-white/[0.15] bg-[#1a191c]/85 backdrop-blur-md hover:bg-[#1A56C8] hover:border-[#1A56C8] transition-all duration-200 shadow-lg z-10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M15 18L9 12L15 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={onNext}
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-white border border-white/[0.15] bg-[#1a191c]/85 backdrop-blur-md hover:bg-[#1A56C8] hover:border-[#1A56C8] transition-all duration-200 shadow-lg z-10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M9 18L15 12L9 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default function WorkShowcaseGallery({
  images,
  title,
  fallbackColors,
  fallbackIndex,
}: WorkShowcaseGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [viewMode, setViewMode] = useState<'gallery' | 'stacked'>('gallery')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const total = images.length
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0

  const goPrev = useCallback(() => {
    if (total <= 1) return
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const goNext = useCallback(() => {
    if (total <= 1) return
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const goLightboxPrev = useCallback(() => {
    if (total <= 1) return
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + total) % total))
  }, [total])

  const goLightboxNext = useCallback(() => {
    if (total <= 1) return
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total))
  }, [total])

  useEffect(() => {
    if (lightboxIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      else if (e.key === 'ArrowLeft') goLightboxPrev()
      else if (e.key === 'ArrowRight') goLightboxNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxIndex, goLightboxPrev, goLightboxNext])

  if (total === 0) {
    return (
      <div
        className="overflow-hidden border border-white/[0.08] bg-[#1a191c]"
        style={{ borderRadius: '20px' }}
      >
        <div className="aspect-[16/9]">
          <PortfolioThumb colors={fallbackColors} index={fallbackIndex} />
        </div>
      </div>
    )
  }

  return (
    <>
      <div>
        {/* Showcase Header Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <span className="type-label" style={{ color: '#A8A6B8' }}>
              Project Showcase
            </span>
            {total > 1 && (
              <span
                className="text-xs font-semibold tabular-nums px-2.5 py-1 rounded-full"
                style={{
                  backgroundColor: 'rgba(26,86,200,0.14)',
                  border: '1px solid rgba(26,86,200,0.32)',
                  color: '#8AAFF0',
                  fontFamily: 'var(--font-figtree)',
                }}
              >
                {viewMode === 'gallery'
                  ? `${String(safeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
                  : `${total} Screens`}
              </span>
            )}
          </div>

          {total > 1 && (
            <div
              className="inline-flex items-center p-1 rounded-full border"
              style={{
                borderColor: 'rgba(255,255,255,0.1)',
                backgroundColor: '#1a191c',
              }}
            >
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200"
                style={{
                  backgroundColor:
                    viewMode === 'gallery' ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: viewMode === 'gallery' ? '#F0EFFF' : '#8E8C9E',
                  fontFamily: 'var(--font-figtree)',
                }}
              >
                Slider
              </button>
              <button
                type="button"
                onClick={() => setViewMode('stacked')}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200"
                style={{
                  backgroundColor:
                    viewMode === 'stacked' ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: viewMode === 'stacked' ? '#F0EFFF' : '#8E8C9E',
                  fontFamily: 'var(--font-figtree)',
                }}
              >
                All ({total})
              </button>
            </div>
          )}
        </div>

        {viewMode === 'gallery' ? (
          <>
            <ScrollableShowcaseFrame
              key={`${images[safeIndex]}-${safeIndex}`}
              src={images[safeIndex]}
              alt={`${title} — showcase ${safeIndex + 1}`}
              label={
                total > 1
                  ? `${title} — Screen ${String(safeIndex + 1).padStart(2, '0')} of ${String(total).padStart(2, '0')}`
                  : title
              }
              onExpand={() => setLightboxIndex(safeIndex)}
              onPrev={goPrev}
              onNext={goNext}
              showArrows={total > 1}
            />

            {/* Thumbnail Strip (anchored to top of each screen) */}
            {total > 1 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 mt-4">
                {images.map((imgUrl, idx) => {
                  const isActive = idx === safeIndex
                  return (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Show image ${idx + 1}`}
                      aria-current={isActive ? 'true' : undefined}
                      className="relative rounded-xl overflow-hidden aspect-[16/10] transition-all duration-300 text-left"
                      style={{
                        background: isActive
                          ? 'linear-gradient(#1a191c, #1a191c) padding-box, linear-gradient(90deg, #1A56C8, #E8231A) border-box'
                          : '#1a191c',
                        border: isActive
                          ? '2px solid transparent'
                          : '1px solid rgba(255,255,255,0.08)',
                        opacity: isActive ? 1 : 0.62,
                        transform: isActive ? 'translateY(-1px)' : 'none',
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgUrl}
                        alt={`${title} thumbnail ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                      <span
                        className="absolute bottom-1.5 left-1.5 text-[10px] font-bold tabular-nums px-1.5 py-0.5 rounded bg-black/75 text-white/90"
                        style={{ fontFamily: 'var(--font-figtree)' }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </>
        ) : (
          /* Stacked Mode — each screen in its own scrollable showcase frame */
          <div className="space-y-8">
            {images.map((imgUrl, idx) => (
              <ScrollableShowcaseFrame
                key={`stacked-${imgUrl}-${idx}`}
                src={imgUrl}
                alt={`${title} — screen ${idx + 1}`}
                label={`${title} — Screen ${String(idx + 1).padStart(2, '0')}`}
                onExpand={() => setLightboxIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Scrollable Fullscreen Lightbox for full-page inspection */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[100] flex flex-col"
            style={{
              backgroundColor: 'rgba(10, 10, 14, 0.95)',
              backdropFilter: 'blur(12px)',
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} fullscreen gallery`}
          >
            {/* Fixed top bar */}
            <div
              className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-white/[0.08] bg-[#111014]/90 flex-shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span
                  className="text-sm font-semibold text-white/90 px-3 py-1 rounded-full bg-white/[0.08] border border-white/[0.12] tabular-nums"
                  style={{ fontFamily: 'var(--font-figtree)' }}
                >
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <span className="text-xs sm:text-sm text-[#A8A6B8] hidden sm:inline">
                  Scroll vertically to inspect full page
                </span>
              </div>

              <div className="flex items-center gap-2">
                {total > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={goLightboxPrev}
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white bg-white/[0.08] hover:bg-[#1A56C8] border border-white/[0.14] transition-colors"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={goLightboxNext}
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white bg-white/[0.08] hover:bg-[#1A56C8] border border-white/[0.14] transition-colors"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  aria-label="Close fullscreen gallery"
                  onClick={() => setLightboxIndex(null)}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white bg-white/[0.1] hover:bg-white/[0.2] border border-white/[0.15] transition-colors text-xl"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Scrollable full-width image container */}
            <div
              className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8"
              onClick={() => setLightboxIndex(null)}
            >
              <div
                className="max-w-5xl mx-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images[lightboxIndex]}
                  alt={`${title} — full view ${lightboxIndex + 1}`}
                  className="w-full h-auto block rounded-xl border border-white/[0.08] shadow-2xl"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
