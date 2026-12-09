'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import { cn } from '@/lib/utils'

interface NavItem {
  href: string
  label: string
  exact?: boolean
  badge?: number
  icon: React.ReactNode
}

interface NavGroup {
  label: string
  items: NavItem[]
}

export default function AdminSidebar({
  unreadInquiries = 0,
  mobileOpen = false,
  onCloseMobile,
}: {
  unreadInquiries?: number
  mobileOpen?: boolean
  onCloseMobile?: () => void
}) {
  const pathname = usePathname()
  const { data: session } = useSession()

  const navGroups: NavGroup[] = [
    {
      label: 'Overview',
      items: [
        {
          href: '/admin',
          label: 'Dashboard',
          exact: true,
          icon: (
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          ),
        },
        {
          href: '/admin/analytics',
          label: 'Analytics',
          icon: (
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          ),
        },
        {
          href: '/admin/inquiries',
          label: 'Inquiries',
          badge: unreadInquiries,
          icon: (
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          ),
        },
      ],
    },
    {
      label: 'Content',
      items: [
        {
          href: '/admin/portfolio',
          label: 'Portfolio',
          icon: (
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          ),
        },
        {
          href: '/admin/blog',
          label: 'Blog Posts',
          icon: (
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          ),
        },
        {
          href: '/admin/pages',
          label: 'Visual CMS',
          icon: (
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          ),
        },
      ],
    },
    {
      label: 'Configuration',
      items: [
        {
          href: '/admin/settings',
          label: 'Site Settings',
          icon: (
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          ),
        },
      ],
    },
  ]

  const isPagesSection = pathname.startsWith('/admin/pages')
  const pageSubLinks = [
    { href: '/admin/pages/home', label: 'Homepage' },
    { href: '/admin/pages/services', label: 'Services' },
    { href: '/admin/pages/about', label: 'About' },
    { href: '/admin/pages/work', label: 'Work' },
    { href: '/admin/pages/pricing', label: 'Pricing' },
    { href: '/admin/pages/blog', label: 'Blog' },
    { href: '/admin/pages/contact', label: 'Contact' },
    { href: '/admin/pages/global', label: 'Header & Footer' },
  ]

  const sidebarContent = (
    <aside className="flex flex-col h-full w-64 bg-[#141317] text-text border-r border-white/[0.08]">
      {/* Brand header */}
      <div className="flex items-center justify-between px-5 h-16 border-b border-white/[0.08] shrink-0">
        <Link
          href="/admin"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 min-w-0"
        >
          <span className="size-8 rounded-lg bg-blue flex items-center justify-center font-heading font-bold text-sm text-white shrink-0">
            BA
          </span>
          <div className="min-w-0">
            <span className="block font-heading text-base font-bold text-text leading-tight truncate">
              Bright<span className="text-blue-light">Ants</span>
            </span>
            <span className="block text-[11px] text-[#8E8C9E] leading-tight">
              Admin Workspace
            </span>
          </div>
        </Link>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 rounded-lg text-text-secondary hover:text-text hover:bg-white/[0.06]"
          >
            <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Navigation groups */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-5" aria-label="Admin navigation">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="px-3 mb-1.5 text-[11px] font-semibold uppercase text-[#8E8C9E]">
              {group.label}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href)

                return (
                  <div key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onCloseMobile}
                      className={cn(
                        'flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150',
                        isActive
                          ? 'bg-blue/15 text-blue-pale border border-blue-light/25'
                          : 'text-text-secondary hover:text-text hover:bg-white/[0.05] border border-transparent'
                      )}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className={cn('shrink-0', isActive ? 'text-blue-light' : 'text-[#8E8C9E]')}>
                          {item.icon}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </span>
                      {typeof item.badge === 'number' && item.badge > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue text-white tabular-nums shrink-0">
                          {item.badge}
                        </span>
                      )}
                    </Link>

                    {/* Expandable page sub-links when inside Site Pages */}
                    {item.href === '/admin/pages' && isPagesSection && (
                      <div className="mt-1 ml-4 pl-3 border-l border-white/[0.08] space-y-0.5">
                        {pageSubLinks.map((sub) => {
                          const subActive = pathname === sub.href
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={onCloseMobile}
                              className={cn(
                                'block px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors',
                                subActive
                                  ? 'text-text bg-white/[0.07]'
                                  : 'text-[#8E8C9E] hover:text-text hover:bg-white/[0.04]'
                              )}
                            >
                              {sub.label}
                            </Link>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer / Account */}
      <div className="p-3 border-t border-white/[0.08] space-y-1 shrink-0">
        {session?.user && (
          <div className="px-3 py-2 mb-1 rounded-lg bg-surface/80 border border-white/[0.06]">
            <p className="text-xs font-medium text-text truncate">
              {session.user.name || 'Admin'}
            </p>
            <p className="text-[11px] text-[#8E8C9E] truncate">
              {session.user.email}
            </p>
          </div>
        )}
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-text-secondary hover:text-text hover:bg-white/[0.05] transition-colors"
        >
          <svg className="size-4 text-[#8E8C9E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          View live site
        </Link>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-text-secondary hover:text-red-pale hover:bg-red/10 transition-colors"
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Sign out
        </button>
      </div>
    </aside>
  )

  return (
    <>
      {/* Desktop fixed sidebar */}
      <div className="hidden lg:block fixed inset-y-0 left-0 z-30">
        {sidebarContent}
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black/65"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-dvh">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  )
}
