'use client'

import { useEffect, useRef, useState } from 'react'

interface HoverScrollThumbProps {
  src: string
  alt: string
  loading?: 'lazy' | 'eager'
}

/**
 * Displays a portfolio card thumbnail anchored to the top.
 * - For tall full-page website screenshots: smoothly scrolls top→bottom on hover
 *   and glides back to top on mouse leave.
 * - For regular landscape/square images: falls back to subtle scale-105 hover zoom.
 */
export default function HoverScrollThumb({
  src,
  alt,
  loading = 'lazy',
}: HoverScrollThumbProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [hovered, setHovered] = useState(false)
  const [overflowPx, setOverflowPx] = useState(0)

  const measure = () => {
    const container = containerRef.current
    const img = imgRef.current
    if (!container || !img || !img.naturalWidth || !img.naturalHeight) return
    const containerW = container.clientWidth
    const containerH = container.clientHeight
    if (!containerW || !containerH) return

    const renderedH = (img.naturalHeight / img.naturalWidth) * containerW
    const extra = Math.max(0, Math.round(renderedH - containerH))
    setOverflowPx(extra > 28 ? extra : 0)
  }

  useEffect(() => {
    measure()
    const el = containerRef.current
    if (!el) return

    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    ro?.observe(el)

    // Listen to hover on the parent `.group` card so hovering anywhere on the card scrolls the preview
    const hoverTarget = el.closest('.group') ?? el
    const onEnter = () => setHovered(true)
    const onLeave = () => setHovered(false)
    hoverTarget.addEventListener('mouseenter', onEnter)
    hoverTarget.addEventListener('mouseleave', onLeave)

    return () => {
      ro?.disconnect()
      hoverTarget.removeEventListener('mouseenter', onEnter)
      hoverTarget.removeEventListener('mouseleave', onLeave)
    }
  }, [src])

  const isTall = overflowPx > 0
  // Smooth, readable speed proportional to full-page height (clamped 2.8s - 10s)
  const downDuration = Math.min(10, Math.max(2.8, overflowPx / 190))

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden bg-[#151418]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        onLoad={measure}
        className={
          isTall
            ? 'w-full h-auto block select-none will-change-transform'
            : 'w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 select-none'
        }
        style={
          isTall
            ? {
                transform: hovered ? `translate3d(0, -${overflowPx}px, 0)` : 'translate3d(0, 0, 0)',
                transitionProperty: 'transform',
                transitionDuration: hovered ? `${downDuration.toFixed(2)}s` : '1.1s',
                transitionTimingFunction: hovered
                  ? 'cubic-bezier(0.25, 0.1, 0.25, 1)'
                  : 'cubic-bezier(0.16, 1, 0.3, 1)',
              }
            : undefined
        }
      />

      {/* Subtle hint badge on tall full-page screenshots when idle */}
      {isTall && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium text-white/90 bg-black/75 border border-white/[0.14] backdrop-blur-md transition-opacity duration-300"
          style={{
            opacity: hovered ? 0 : 1,
            fontFamily: 'var(--font-figtree)',
          }}
        >
          Hover to scroll ↕
        </span>
      )}
    </div>
  )
}
