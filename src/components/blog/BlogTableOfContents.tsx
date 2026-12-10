'use client'

import { useEffect, useRef, useState } from 'react'
import type { BlogTocItem } from '@/lib/sanitize'

interface BlogTableOfContentsProps {
  headings: BlogTocItem[]
}

export function BlogTableOfContents({ headings }: BlogTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? '')
  const isClickScrollingRef = useRef(false)
  const unlockTimerRef = useRef<number | null>(null)

  useEffect(() => {
    if (headings.length === 0) return

    const updateActive = () => {
      if (isClickScrollingRef.current) return

      const offset = 156
      let current = headings[0].id

      for (const h of headings) {
        const el = document.getElementById(h.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= offset) {
          current = h.id
        } else {
          break
        }
      }

      // If scrolled to the very bottom of the page, highlight the final heading
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      if (nearBottom) {
        current = headings[headings.length - 1].id
      }

      setActiveId(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current)
      }
    }
  }, [headings])

  const handleJump = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    isClickScrollingRef.current = true
    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current)
    }
    unlockTimerRef.current = window.setTimeout(() => {
      isClickScrollingRef.current = false
      unlockTimerRef.current = null
    }, 800)
    setActiveId(id)
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', `#${id}`)
    }
  }

  if (headings.length === 0) return null

  return (
    <nav
      aria-label="On this page"
      className="sticky top-28"
      style={{ position: 'sticky', top: '7rem' }}
    >
      <p
        className="text-[13px] font-semibold mb-4"
        style={{
          color: '#8E8C9E',
          fontFamily: 'var(--font-figtree), system-ui, sans-serif',
        }}
      >
        On this page
      </p>

      <ul
        className="relative space-y-0.5"
        style={{ borderLeft: '1px solid rgba(255,255,255,0.1)' }}
      >
        {headings.map((item) => {
          const isActive = activeId === item.id
          return (
            <li key={item.id} className="relative">
              {/* Crisp blue active indicator bar overlapping the left track */}
              <span
                aria-hidden="true"
                className="absolute -left-px top-1 bottom-1 w-[2px] rounded-full transition-all duration-200"
                style={{
                  backgroundColor: '#3B82F6',
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? 'scaleY(1)' : 'scaleY(0.5)',
                }}
              />
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleJump(item.id)
                }}
                aria-current={isActive ? 'location' : undefined}
                className="block py-2 transition-colors duration-200 leading-snug"
                style={{
                  paddingLeft: item.level === 3 ? '24px' : '16px',
                  fontSize: item.level === 3 ? '13.5px' : '14.5px',
                  fontWeight: isActive ? 500 : 400,
                  color: isActive ? '#FFFFFF' : '#8E8C9E',
                  fontFamily: 'var(--font-figtree), system-ui, sans-serif',
                }}
              >
                <span className={isActive ? 'text-white' : 'hover:text-[#D4D2E0] transition-colors'}>
                  {item.text}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function MobileBlogToc({ headings }: BlogTableOfContentsProps) {
  const [open, setOpen] = useState(false)

  if (headings.length === 0) return null

  const handleJump = (id: string) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="lg:hidden mb-6 rounded-xl border border-white/[0.08] bg-[#1a191c] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between px-4 py-3.5 text-left"
        style={{ fontFamily: 'var(--font-figtree), system-ui, sans-serif' }}
      >
        <span className="text-sm font-medium text-[#D4D2E0]">On this page</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[#8E8C9E] transition-transform duration-200"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          <path
            d="M6 9L12 15L18 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <ul
            className="px-4 pb-4 space-y-1 border-t border-white/[0.06] pt-3"
          >
            {headings.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleJump(item.id)
                  }}
                  className="block py-1.5 text-sm text-[#A8A6B8] hover:text-white transition-colors"
                  style={{
                    paddingLeft: item.level === 3 ? '16px' : '0px',
                    fontFamily: 'var(--font-figtree), system-ui, sans-serif',
                  }}
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
