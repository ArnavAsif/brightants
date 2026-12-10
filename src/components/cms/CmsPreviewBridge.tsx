'use client'

import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'

interface BoxRect {
  top: number
  left: number
  width: number
  height: number
  label: string
  fieldType?: string
}

function getSafeRect(el: HTMLElement, label: string, fieldType?: string): BoxRect {
  const r = el.getBoundingClientRect()
  return {
    top: r.top,
    left: r.left,
    width: r.width,
    height: r.height,
    label,
    fieldType,
  }
}

function isSafePreviewImageUrl(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed) return false
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.startsWith('/\\')) {
    return true
  }
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export default function CmsPreviewBridge() {
  const searchParams = useSearchParams()
  const isPreviewQuery = searchParams?.get('cmsPreview') === '1'
  const [mode, setMode] = useState<'edit' | 'browse'>('edit')
  const [hoverBox, setHoverBox] = useState<BoxRect | null>(null)
  const [selectedBox, setSelectedBox] = useState<BoxRect | null>(null)
  const [sectionBox, setSectionBox] = useState<BoxRect | null>(null)

  const selectedElRef = useRef<HTMLElement | null>(null)
  const selectedMetaRef = useRef<{ label: string; fieldType?: string } | null>(null)
  const sectionElRef = useRef<HTMLElement | null>(null)
  const sectionLabelRef = useRef<string>('')
  const modeRef = useRef<'edit' | 'browse'>('edit')

  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  useEffect(() => {
    if (!isPreviewQuery) return
    if (typeof window === 'undefined' || window.self === window.top) return

    const origin = window.location.origin

    // Notify parent Visual Editor that the live preview is ready
    window.parent.postMessage(
      { type: 'CMS_PREVIEW_READY', pathname: window.location.pathname },
      origin
    )

    const syncRects = () => {
      if (selectedElRef.current && document.contains(selectedElRef.current) && selectedMetaRef.current) {
        setSelectedBox(
          getSafeRect(
            selectedElRef.current,
            selectedMetaRef.current.label,
            selectedMetaRef.current.fieldType
          )
        )
      }
      if (sectionElRef.current && document.contains(sectionElRef.current)) {
        setSectionBox(getSafeRect(sectionElRef.current, sectionLabelRef.current))
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (modeRef.current !== 'edit') return
      const target = e.target as HTMLElement | null
      if (!target) return
      const fieldEl = target.closest<HTMLElement>('[data-cms-field]')
      if (fieldEl) {
        if (fieldEl === selectedElRef.current) {
          setHoverBox(null)
          return
        }
        const label =
          fieldEl.getAttribute('data-cms-label') ||
          fieldEl.getAttribute('data-cms-field') ||
          'Editable element'
        const fieldType = fieldEl.getAttribute('data-cms-type') || 'text'
        setHoverBox(getSafeRect(fieldEl, label, fieldType))
        return
      }
      setHoverBox(null)
    }

    const handleMouseLeave = () => {
      setHoverBox(null)
    }

    const handleClick = (e: MouseEvent) => {
      if (modeRef.current !== 'edit') return
      const target = e.target as HTMLElement | null
      if (!target) return

      const fieldEl = target.closest<HTMLElement>('[data-cms-field]')
      if (fieldEl) {
        e.preventDefault()
        e.stopPropagation()

        const page = fieldEl.getAttribute('data-cms-page') || ''
        const section = fieldEl.getAttribute('data-cms-section') || ''
        const field = fieldEl.getAttribute('data-cms-field') || ''
        const fieldType = fieldEl.getAttribute('data-cms-type') || 'text'
        const label = fieldEl.getAttribute('data-cms-label') || field

        selectedElRef.current = fieldEl
        selectedMetaRef.current = { label, fieldType }
        setSelectedBox(getSafeRect(fieldEl, label, fieldType))
        setHoverBox(null)

        const secRoot = fieldEl.closest<HTMLElement>('[data-cms-section-root]')
        if (secRoot) {
          sectionElRef.current = secRoot
          sectionLabelRef.current =
            secRoot.getAttribute('data-cms-section-name') || section
          setSectionBox(getSafeRect(secRoot, sectionLabelRef.current))
        }

        window.parent.postMessage(
          {
            type: 'CMS_SELECT_FIELD',
            page,
            section,
            field,
            fieldType,
            label,
          },
          origin
        )
        return
      }

      const secRoot = target.closest<HTMLElement>('[data-cms-section-root]')
      if (secRoot) {
        // Prevent accidental navigation on non-field links while in Edit mode
        const anchor = target.closest('a')
        if (anchor) {
          e.preventDefault()
        }

        const page = secRoot.getAttribute('data-cms-section-page') || ''
        const section = secRoot.getAttribute('data-cms-section-root') || ''
        const name = secRoot.getAttribute('data-cms-section-name') || section

        sectionElRef.current = secRoot
        sectionLabelRef.current = name
        selectedElRef.current = null
        selectedMetaRef.current = null
        setSelectedBox(null)
        setSectionBox(getSafeRect(secRoot, name))

        window.parent.postMessage(
          {
            type: 'CMS_SELECT_SECTION',
            page,
            section,
          },
          origin
        )
      }
    }

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== origin) return
      const msg = event.data as Record<string, unknown> | null
      if (!msg || typeof msg !== 'object') return

      if (msg.type === 'CMS_SET_MODE') {
        const nextMode = msg.mode === 'browse' ? 'browse' : 'edit'
        setMode(nextMode)
        if (nextMode === 'browse') {
          setHoverBox(null)
          setSelectedBox(null)
          setSectionBox(null)
        }
        return
      }

      if (msg.type === 'CMS_FOCUS_SECTION' && typeof msg.sectionId === 'string') {
        const el = document.querySelector<HTMLElement>(
          `[data-cms-section-root="${CSS.escape(msg.sectionId)}"]`
        )
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' })
          const name = el.getAttribute('data-cms-section-name') || msg.sectionId
          sectionElRef.current = el
          sectionLabelRef.current = name
          selectedElRef.current = null
          selectedMetaRef.current = null
          setSelectedBox(null)
          setTimeout(syncRects, 350)
          syncRects()
        }
        return
      }

      if (msg.type === 'CMS_FOCUS_FIELD' && typeof msg.field === 'string') {
        const el = document.querySelector<HTMLElement>(
          `[data-cms-field="${CSS.escape(msg.field)}"]`
        )
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' })
          const label = el.getAttribute('data-cms-label') || msg.field
          const fieldType = el.getAttribute('data-cms-type') || 'text'
          selectedElRef.current = el
          selectedMetaRef.current = { label, fieldType }
          setTimeout(syncRects, 350)
          syncRects()
        }
        return
      }

      if (
        msg.type === 'CMS_LIVE_UPDATE_FIELD' &&
        typeof msg.field === 'string' &&
        typeof msg.value === 'string'
      ) {
        // Notify React client components (e.g., Pricing prices/bullets, Testimonials list)
        window.dispatchEvent(
          new CustomEvent('cms-live-field', {
            detail: {
              page: typeof msg.page === 'string' ? msg.page : '',
              field: msg.field,
              fieldType: typeof msg.fieldType === 'string' ? msg.fieldType : 'text',
              value: msg.value,
            },
          })
        )

        const fieldSelector =
          typeof msg.page === 'string' && msg.page
            ? `[data-cms-page="${CSS.escape(msg.page)}"][data-cms-field="${CSS.escape(msg.field)}"]`
            : `[data-cms-field="${CSS.escape(msg.field)}"]`
        const els = document.querySelectorAll<HTMLElement>(fieldSelector)
        els.forEach((el) => {
          const type = el.getAttribute('data-cms-type') || String(msg.fieldType || 'text')
          // Structured lists and live-managed formatted fields are re-rendered by React
          if (
            type === 'pricing_features' ||
            type === 'testimonials_list' ||
            type === 'pills_list' ||
            el.getAttribute('data-cms-live-managed') === 'true'
          ) {
            return
          }
          if (type === 'image') {
            if (!isSafePreviewImageUrl(msg.value as string)) return
            const img = el.tagName === 'IMG' ? (el as HTMLImageElement) : el.querySelector('img')
            if (img) {
              img.removeAttribute('srcset')
              img.src = msg.value as string
            }
          } else {
            el.textContent = msg.value as string
          }
        })
        requestAnimationFrame(syncRects)
      }
    }

    document.addEventListener('mousemove', handleMouseMove, true)
    document.addEventListener('mouseleave', handleMouseLeave, true)
    document.addEventListener('click', handleClick, true)
    window.addEventListener('message', handleMessage)
    window.addEventListener('scroll', syncRects, { passive: true })
    window.addEventListener('resize', syncRects)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove, true)
      document.removeEventListener('mouseleave', handleMouseLeave, true)
      document.removeEventListener('click', handleClick, true)
      window.removeEventListener('message', handleMessage)
      window.removeEventListener('scroll', syncRects)
      window.removeEventListener('resize', syncRects)
    }
  }, [isPreviewQuery])

  if (!isPreviewQuery || mode !== 'edit') return null

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999]"
      aria-hidden="true"
    >
      {/* Active Section Outline */}
      {sectionBox && sectionBox.width > 0 && sectionBox.height > 0 && (
        <div
          style={{
            position: 'fixed',
            top: sectionBox.top,
            left: sectionBox.left,
            width: sectionBox.width,
            height: sectionBox.height,
            outline: '1px dashed rgba(74, 125, 232, 0.55)',
            outlineOffset: '-1px',
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: 6,
              left: 8,
              background: 'rgba(17, 16, 19, 0.9)',
              color: '#8AAFF0',
              border: '1px solid rgba(74, 125, 232, 0.45)',
              fontSize: 10,
              fontWeight: 600,
              padding: '2px 7px',
              borderRadius: 6,
              letterSpacing: '0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            Section: {sectionBox.label}
          </span>
        </div>
      )}

      {/* Hover Field Outline */}
      {hoverBox && hoverBox.width > 0 && hoverBox.height > 0 && (
        <div
          style={{
            position: 'fixed',
            top: hoverBox.top - 3,
            left: hoverBox.left - 3,
            width: hoverBox.width + 6,
            height: hoverBox.height + 6,
            border: '1.5px solid #4A7DE8',
            background: 'rgba(74, 125, 232, 0.08)',
            borderRadius: 6,
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: hoverBox.top > 28 ? -24 : 'calc(100% + 4px)',
              left: 0,
              background: '#1A56C8',
              color: '#FFFFFF',
              fontSize: 10,
              fontWeight: 600,
              padding: '2px 7px',
              borderRadius: 5,
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 12px rgba(0,0,0,0.35)',
            }}
          >
            {hoverBox.fieldType === 'image'
              ? 'Image: '
              : hoverBox.fieldType === 'pricing_features'
              ? 'Edit Features: '
              : hoverBox.fieldType === 'testimonials_list'
              ? 'Manage Testimonials: '
              : hoverBox.fieldType === 'pills_list'
              ? 'Edit Pills: '
              : 'Edit: '}
            {hoverBox.label}
          </span>
        </div>
      )}

      {/* Selected Field Outline */}
      {selectedBox && selectedBox.width > 0 && selectedBox.height > 0 && (
        <div
          style={{
            position: 'fixed',
            top: selectedBox.top - 4,
            left: selectedBox.left - 4,
            width: selectedBox.width + 8,
            height: selectedBox.height + 8,
            border: '2px solid #4A7DE8',
            boxShadow: '0 0 0 3px rgba(26, 86, 200, 0.28)',
            borderRadius: 6,
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: selectedBox.top > 30 ? -26 : 'calc(100% + 4px)',
              left: 0,
              background: '#1A56C8',
              color: '#FFFFFF',
              fontSize: 11,
              fontWeight: 600,
              padding: '2px 8px',
              borderRadius: 5,
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 14px rgba(0,0,0,0.45)',
            }}
          >
            Selected: {selectedBox.label}
          </span>
        </div>
      )}
    </div>
  )
}
