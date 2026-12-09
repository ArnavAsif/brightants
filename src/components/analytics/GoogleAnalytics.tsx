'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import Script from 'next/script'

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

interface GoogleAnalyticsProps {
  measurementId?: string
}

const VALID_GA4_ID = /^G-[A-Z0-9]+$/i

function hasUserOptedOut(): boolean {
  if (typeof window === 'undefined') return false
  const nav = navigator as Navigator & {
    globalPrivacyControl?: boolean
    msDoNotTrack?: string
  }
  const win = window as Window & { doNotTrack?: string }
  if (
    nav.doNotTrack === '1' ||
    win.doNotTrack === '1' ||
    nav.msDoNotTrack === '1' ||
    nav.globalPrivacyControl === true
  ) {
    return true
  }
  try {
    if (window.localStorage.getItem('ga_opt_out') === 'true') {
      return true
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  return false
}

export default function GoogleAnalytics({ measurementId }: GoogleAnalyticsProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const lastTrackedUrlRef = useRef<string | null>(null)

  const id = (measurementId || '').trim().replace(/^["']+|["']+$/g, '').trim()
  const isValidId = VALID_GA4_ID.test(id)
  const isAdminRoute = pathname?.startsWith('/admin') ?? false

  useEffect(() => {
    if (!isValidId || isAdminRoute) return
    if (hasUserOptedOut()) return

    const query = searchParams?.toString()
    const fullPath = query ? `${pathname}?${query}` : pathname || '/'

    // Prevent duplicate page_view events on Strict Mode double-mount or re-renders
    if (lastTrackedUrlRef.current === fullPath) return
    lastTrackedUrlRef.current = fullPath

    // Wait one animation frame so Next.js metadata updates document.title for the new route
    const rafId = window.requestAnimationFrame(() => {
      window.dataLayer = window.dataLayer || []
      if (typeof window.gtag !== 'function') {
        window.gtag = function gtag() {
          // eslint-disable-next-line prefer-rest-params
          window.dataLayer.push(arguments)
        }
      }
      window.gtag('event', 'page_view', {
        page_title: document.title,
        page_location: window.location.href,
        page_path: fullPath,
      })
    })

    return () => window.cancelAnimationFrame(rafId)
  }, [id, isValidId, isAdminRoute, pathname, searchParams])

  // Never load analytics scripts on /admin routes or if ID is absent/invalid
  if (!isValidId || isAdminRoute) {
    return null
  }

  return (
    <>
      <Script
        id="ga4-gtag-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-gtag-init" strategy="afterInteractive">
        {`
          (function() {
            var dnt = navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true;
            var optedOut = false;
            try { optedOut = window.localStorage.getItem('ga_opt_out') === 'true'; } catch (e) {}
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = window.gtag || gtag;
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: (dnt || optedOut) ? 'denied' : 'granted'
            });
            if (dnt || optedOut) {
              window['ga-disable-${id}'] = true;
              return;
            }
            gtag('js', new Date());
            gtag('config', '${id}', {
              send_page_view: false,
              anonymize_ip: true,
              cookie_flags: 'SameSite=None;Secure'
            });
          })();
        `}
      </Script>
    </>
  )
}
