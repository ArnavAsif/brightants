'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import AdminSidebar from './AdminSidebar'
import CommandPalette from './CommandPalette'

const SEGMENT_LABELS: Record<string, string> = {
  admin: 'Dashboard',
  analytics: 'Analytics',
  inquiries: 'Inquiries',
  blog: 'Blog',
  portfolio: 'Portfolio',
  pages: 'Visual CMS',
  settings: 'Settings',
  new: 'New',
  home: 'Homepage',
  about: 'About',
  services: 'Services',
  work: 'Work',
  pricing: 'Pricing',
  contact: 'Contact',
  global: 'Header & Footer',
}

function buildBreadcrumbs(pathname: string) {
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length <= 1) {
    return [{ label: 'Dashboard', href: '/admin' }]
  }

  const crumbs: Array<{ label: string; href: string }> = []
  let acc = ''
  for (let i = 0; i < parts.length; i++) {
    const seg = parts[i]
    acc += `/${seg}`
    const mapped = SEGMENT_LABELS[seg]
    const label = mapped ?? (seg.length > 20 ? 'Details' : seg)
    crumbs.push({ label, href: acc })
  }
  return crumbs
}

export default function AdminLayoutClient({
  children,
  initialUnreadInquiries = 0,
}: {
  children: React.ReactNode
  initialUnreadInquiries?: number
}) {
  const pathname = usePathname()
  const isLogin = pathname === '/admin/login'
  const isVisualCmsFullscreen =
    pathname.startsWith('/admin/pages/') && pathname !== '/admin/pages'

  const [mobileOpenPathname, setMobileOpenPathname] = useState<string | null>(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const mobileOpen = mobileOpenPathname === pathname

  useEffect(() => {
    if (isLogin || isVisualCmsFullscreen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isLogin, isVisualCmsFullscreen])

  const breadcrumbs = useMemo(() => buildBreadcrumbs(pathname), [pathname])

  if (isLogin || isVisualCmsFullscreen) {
    return <>{children}</>
  }

  return (
    <div className="min-h-dvh bg-base text-text flex">
      <AdminSidebar
        unreadInquiries={initialUnreadInquiries}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpenPathname(null)}
      />

      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Top utility bar */}
        <header className="sticky top-0 z-20 h-16 bg-[#141317]/95 border-b border-white/[0.08] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpenPathname(pathname)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-text-secondary hover:text-text hover:bg-white/[0.06]"
            >
              <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Breadcrumbs */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1
                return (
                  <span key={crumb.href} className="flex items-center gap-1.5 min-w-0">
                    {idx > 0 && (
                      <span className="text-[#6A6878]" aria-hidden="true">/</span>
                    )}
                    {isLast ? (
                      <span className="font-medium text-text truncate">
                        {crumb.label}
                      </span>
                    ) : (
                      <Link
                        href={crumb.href}
                        className="text-text-secondary hover:text-text transition-colors truncate"
                      >
                        {crumb.label}
                      </Link>
                    )}
                  </span>
                )
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-surface border border-white/[0.10] hover:border-white/[0.20] text-xs text-text-secondary hover:text-text transition-colors"
            >
              <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
              <span className="hidden sm:inline">Quick jump</span>
              <kbd className="hidden md:inline-block text-[10px] px-1.5 py-0.5 rounded bg-card border border-white/[0.10] text-[#8E8C9E]">
                Ctrl K
              </kbd>
            </button>

            <Link
              href="/admin/blog/new"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-card border border-white/[0.10] text-xs font-medium text-text transition-colors"
            >
              + Post
            </Link>
            <Link
              href="/admin/portfolio/new"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue hover:bg-blue-mid text-xs font-medium text-white transition-colors"
            >
              + Project
            </Link>
          </div>
        </header>

        {/* Main page content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  )
}
