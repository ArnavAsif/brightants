'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

interface CommandItem {
  id: string
  label: string
  group: 'Navigation' | 'Create' | 'Page Editors'
  hint?: string
  href: string
  external?: boolean
}

const COMMANDS: CommandItem[] = [
  { id: 'new-post', label: 'New Blog Post', group: 'Create', hint: 'Write an article', href: '/admin/blog/new' },
  { id: 'new-port', label: 'New Portfolio Item', group: 'Create', hint: 'Add case study', href: '/admin/portfolio/new' },
  { id: 'dash', label: 'Dashboard Overview', group: 'Navigation', hint: 'Stats & activity', href: '/admin' },
  { id: 'analytics', label: 'Website Analytics', group: 'Navigation', hint: 'GA4 traffic & reports', href: '/admin/analytics' },
  { id: 'inq', label: 'Inquiries Inbox', group: 'Navigation', hint: 'Client messages', href: '/admin/inquiries' },
  { id: 'blog', label: 'Blog Posts', group: 'Navigation', hint: 'Manage articles', href: '/admin/blog' },
  { id: 'port', label: 'Portfolio Projects', group: 'Navigation', hint: 'Case studies', href: '/admin/portfolio' },
  { id: 'pages', label: 'Visual CMS Pages Hub', group: 'Navigation', hint: 'All editable pages', href: '/admin/pages' },
  { id: 'settings', label: 'Site Settings', group: 'Navigation', hint: 'Brand, SEO & social', href: '/admin/settings' },
  { id: 'live-site', label: 'Open Live Website', group: 'Navigation', hint: 'Opens in new tab', href: '/', external: true },
  { id: 'edit-home', label: 'Visual Editor: Homepage', group: 'Page Editors', hint: 'Hero, Services, CTA', href: '/admin/pages/home' },
  { id: 'edit-services', label: 'Visual Editor: Services', group: 'Page Editors', hint: 'Services & illustrations', href: '/admin/pages/services' },
  { id: 'edit-about', label: 'Visual Editor: About', group: 'Page Editors', hint: 'Story, team & values', href: '/admin/pages/about' },
  { id: 'edit-work', label: 'Visual Editor: Work', group: 'Page Editors', hint: 'Portfolio page copy', href: '/admin/pages/work' },
  { id: 'edit-pricing', label: 'Visual Editor: Pricing', group: 'Page Editors', hint: 'Plans, projects & FAQs', href: '/admin/pages/pricing' },
  { id: 'edit-blog', label: 'Visual Editor: Blog', group: 'Page Editors', hint: 'Blog hero & labels', href: '/admin/pages/blog' },
  { id: 'edit-contact', label: 'Visual Editor: Contact', group: 'Page Editors', hint: 'Details & FAQs', href: '/admin/pages/contact' },
  { id: 'edit-global', label: 'Visual Editor: Header & Footer', group: 'Page Editors', hint: 'Logos, nav & footer', href: '/admin/pages/global' },
]

export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  if (!open) return null
  return <CommandPaletteDialog onClose={onClose} />
}

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return COMMANDS
    return COMMANDS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint ?? '').toLowerCase().includes(q)
    )
  }, [query])

  useEffect(() => {
    const rafId = requestAnimationFrame(() => inputRef.current?.focus())
    return () => cancelAnimationFrame(rafId)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        )
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault()
        const target = filtered[activeIndex]
        onClose()
        if (target.external) {
          window.open(target.href, '_blank', 'noopener,noreferrer')
        } else {
          router.push(target.href)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [filtered, activeIndex, onClose, router])

  const groups = ['Create', 'Navigation', 'Page Editors'] as const

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/70"
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-lg rounded-xl bg-surface border border-white/[0.12] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.08]">
          <svg
            className="size-4 text-text-secondary shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            placeholder="Jump to a section, page editor, or action..."
            className="w-full bg-transparent text-sm text-text placeholder:text-[#7c7a8c] focus:outline-none"
          />
          <kbd className="text-[11px] text-text-secondary bg-card border border-white/[0.10] rounded px-1.5 py-0.5 shrink-0">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-text-secondary">
              No matching sections or actions.
            </p>
          ) : (
            groups.map((group) => {
              const items = filtered.filter((i) => i.group === group)
              if (items.length === 0) return null
              return (
                <div key={group} className="mb-1">
                  <div className="px-4 py-1.5 text-[11px] font-semibold uppercase text-[#8E8C9E]">
                    {group}
                  </div>
                  {items.map((item) => {
                    const idx = filtered.indexOf(item)
                    const isActive = idx === activeIndex
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          onClose()
                          if (item.external) {
                            window.open(item.href, '_blank', 'noopener,noreferrer')
                          } else {
                            router.push(item.href)
                          }
                        }}
                        className={cn(
                          'w-full flex items-center justify-between gap-3 px-4 py-2 text-left text-sm transition-colors',
                          isActive
                            ? 'bg-blue/20 text-text'
                            : 'text-text-secondary hover:bg-white/[0.04] hover:text-text'
                        )}
                      >
                        <span className="font-medium truncate">{item.label}</span>
                        {item.hint && (
                          <span className="text-xs text-[#8E8C9E] shrink-0">
                            {item.hint}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
