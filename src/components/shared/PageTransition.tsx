'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

export default function PageTransition({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isAdmin = pathname.startsWith('/admin')
  const barRef = useRef<HTMLDivElement>(null)
  const shellRef = useRef<HTMLDivElement>(null)
  const navigatingRef = useRef(false)
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id)
    }
    timersRef.current = []
  }

  // Listen for internal link clicks to provide instant exit feedback & top progress bar
  useEffect(() => {
    if (isAdmin) return

    const startTransition = () => {
      clearTimers()
      navigatingRef.current = true

      if (shellRef.current) {
        shellRef.current.dataset.navigating = 'true'
      }

      const bar = barRef.current
      if (bar) {
        bar.style.transition = 'none'
        bar.style.opacity = '1'
        bar.style.transform = 'scaleX(0.08)'
        // Force style flush so the next transform transitions smoothly
        void bar.offsetWidth
        bar.style.transition =
          'transform 520ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease'
        bar.style.transform = 'scaleX(0.76)'
      }

      // Safety fallback in case navigation is aborted or stalls
      const fallbackId = window.setTimeout(() => {
        if (!navigatingRef.current) return
        navigatingRef.current = false
        if (shellRef.current) {
          delete shellRef.current.dataset.navigating
        }
        if (barRef.current) {
          barRef.current.style.opacity = '0'
          barRef.current.style.transform = 'scaleX(0)'
        }
      }, 4500)
      timersRef.current.push(fallbackId)
    }

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return
      }

      const target = e.target as HTMLElement | null
      const anchor = target?.closest('a')
      if (!anchor) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return

      const href = anchor.getAttribute('href')
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
        return
      }

      try {
        const nextUrl = new URL(anchor.href, window.location.href)
        if (nextUrl.origin !== window.location.origin) return
        if (nextUrl.pathname === window.location.pathname) return
        if (nextUrl.pathname.startsWith('/admin')) return
        startTransition()
      } catch {
        // Ignore malformed URLs
      }
    }

    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      clearTimers()
    }
  }, [isAdmin])

  // Complete progress bar cleanly when the new pathname finishes mounting
  useEffect(() => {
    if (isAdmin) return

    clearTimers()
    if (shellRef.current) {
      delete shellRef.current.dataset.navigating
    }

    const bar = barRef.current
    if (bar && navigatingRef.current) {
      navigatingRef.current = false
      bar.style.transition =
        'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 260ms ease 160ms'
      bar.style.transform = 'scaleX(1)'
      bar.style.opacity = '0'

      const resetId = window.setTimeout(() => {
        if (barRef.current && !navigatingRef.current) {
          barRef.current.style.transition = 'none'
          barRef.current.style.transform = 'scaleX(0)'
        }
      }, 460)
      timersRef.current.push(resetId)
    } else {
      navigatingRef.current = false
    }
  }, [pathname, isAdmin])

  if (isAdmin) {
    return <>{children}</>
  }

  return (
    <>
      {/* Sleek top brand progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[9999] h-[2.5px] pointer-events-none"
      >
        <div
          ref={barRef}
          style={{
            width: '100%',
            height: '100%',
            transformOrigin: 'left center',
            transform: 'scaleX(0)',
            opacity: 0,
            background: 'linear-gradient(90deg, #1A56C8 0%, #4A7DE8 52%, #E8231A 100%)',
            boxShadow: '0 0 12px rgba(74, 125, 232, 0.65), 0 0 6px rgba(232, 35, 26, 0.45)',
          }}
        />
      </div>

      {/* Remounts cleanly per route to replay smooth entrance on <main> while keeping fixed <Header> steady */}
      <div
        ref={shellRef}
        key={pathname}
        className="page-transition-shell"
      >
        {children}
      </div>
    </>
  )
}
