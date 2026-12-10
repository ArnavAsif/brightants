'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { uploadAdminImage } from '@/lib/admin-upload'
import { CMS_PAGES, type CmsFieldDefinition } from '@/lib/cms-schema'
import type { ResolvedCmsPageState, ResolvedCmsSection } from '@/lib/cms-content'
import {
  DEFAULT_TESTIMONIALS,
  type PricingFeatureItem,
  type TestimonialItem,
} from '@/lib/cms-structured'
import {
  AdminButton,
  AlertBanner,
  ConfirmDialog,
  StatusBadge,
  adminInputClass,
  adminLabelClass,
} from '@/components/admin/ui'

type ViewportMode = 'desktop' | 'tablet' | 'mobile'

interface MediaLibraryItem {
  name: string
  url: string
  size: number
  createdAt: string | null
}

function fieldTypeLabel(type: CmsFieldDefinition['type']): string {
  if (type === 'image') return 'Image'
  if (type === 'pricing_features') return 'Bullets'
  if (type === 'testimonials_list') return 'Testimonials'
  if (type === 'pills_list') return 'Pills'
  return 'Text'
}

function parseDraftPills(raw: string, fallbackRaw: string): string[] {
  for (const candidate of [raw, fallbackRaw]) {
    if (!candidate) continue
    try {
      const parsed = JSON.parse(candidate)
      if (Array.isArray(parsed)) {
        return parsed.map((i) => String(i ?? ''))
      }
    } catch {
      // try fallback
    }
  }
  return []
}

function parseDraftPricingFeatures(
  raw: string,
  fallbackRaw: string
): PricingFeatureItem[] {
  for (const candidate of [raw, fallbackRaw]) {
    if (!candidate) continue
    try {
      const parsed = JSON.parse(candidate)
      if (Array.isArray(parsed)) {
        return parsed
          .filter((i): i is Record<string, unknown> => !!i && typeof i === 'object')
          .map((i) => ({
            text: String(i.text ?? ''),
            included: Boolean(i.included),
          }))
      }
    } catch {
      // try fallback
    }
  }
  return []
}

function parseDraftTestimonials(
  raw: string,
  fallbackRaw: string
): TestimonialItem[] {
  for (const candidate of [raw, fallbackRaw]) {
    if (!candidate) continue
    try {
      const parsed = JSON.parse(candidate)
      if (Array.isArray(parsed)) {
        return parsed
          .filter((i): i is Record<string, unknown> => !!i && typeof i === 'object')
          .map((i, idx) => ({
            id: String(i.id || `t-${idx + 1}`),
            quote: String(i.quote ?? ''),
            author: String(i.author ?? ''),
            role: String(i.role ?? ''),
            avatar: String(i.avatar ?? ''),
          }))
      }
    } catch {
      // try fallback
    }
  }
  return DEFAULT_TESTIMONIALS
}

function authorInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'BA'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function VisualCmsEditor({
  initialState,
}: {
  initialState: ResolvedCmsPageState
}) {
  return <VisualCmsEditorInner key={initialState.pageId} initialState={initialState} />
}

function VisualCmsEditorInner({
  initialState,
}: {
  initialState: ResolvedCmsPageState
}) {
  const router = useRouter()
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [state, setState] = useState<ResolvedCmsPageState>(initialState)
  const [draftValues, setDraftValues] = useState<Record<string, string>>(initialState.values)
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(
    initialState.sections.find((s) => !s.isDeleted)?.id ?? null
  )
  const [selectedFieldKey, setSelectedFieldKey] = useState<string | null>(null)

  const [viewport, setViewport] = useState<ViewportMode>('desktop')
  const [previewMode, setPreviewMode] = useState<'edit' | 'browse'>('edit')
  const [previewNonce, setPreviewNonce] = useState(0)
  const [previewReady, setPreviewReady] = useState(false)
  const [mobilePanel, setMobilePanel] = useState<'preview' | 'sections' | 'editor'>('preview')

  const [saving, setSaving] = useState(false)
  const [mutatingSection, setMutatingSection] = useState<string | null>(null)
  const [uploadingField, setUploadingField] = useState<string | null>(null)
  const [dragSectionId, setDragSectionId] = useState<string | null>(null)
  const [dragOverSectionId, setDragOverSectionId] = useState<string | null>(null)
  const [trashOpen, setTrashOpen] = useState(false)

  const [mediaOpenForKey, setMediaOpenForKey] = useState<string | null>(null)
  const [mediaItems, setMediaItems] = useState<MediaLibraryItem[]>([])
  const [mediaLoading, setMediaLoading] = useState(false)

  const [confirmSoftDelete, setConfirmSoftDelete] = useState<ResolvedCmsSection | null>(null)
  const [confirmPermDelete, setConfirmPermDelete] = useState<ResolvedCmsSection | null>(null)
  const [feedback, setFeedback] = useState<{
    tone: 'success' | 'error' | 'info'
    message: string
  } | null>(null)

  const dirtyFields = useMemo(() => {
    const changed: Record<string, string> = {}
    for (const [k, v] of Object.entries(draftValues)) {
      if ((state.values[k] ?? '') !== v) {
        changed[k] = v
      }
    }
    return changed
  }, [draftValues, state.values])

  const dirtyCount = Object.keys(dirtyFields).length

  const activeSections = useMemo(
    () => state.sections.filter((s) => !s.isDeleted),
    [state.sections]
  )
  const deletedSections = useMemo(
    () => state.sections.filter((s) => s.isDeleted),
    [state.sections]
  )

  const selectedSection = useMemo(
    () => state.sections.find((s) => s.id === selectedSectionId) ?? null,
    [state.sections, selectedSectionId]
  )

  let selectedFieldMeta: {
    section: ResolvedCmsSection
    field: CmsFieldDefinition
    fullKey: string
  } | null = null
  if (selectedFieldKey) {
    for (const sec of state.sections) {
      for (const f of sec.fields) {
        const fullKey = `${sec.id}.${f.key}`
        if (fullKey === selectedFieldKey) {
          selectedFieldMeta = { section: sec, field: f, fullKey }
          break
        }
      }
      if (selectedFieldMeta) break
    }
  }

  const postToPreview = useCallback((payload: Record<string, unknown>) => {
    const win = iframeRef.current?.contentWindow
    if (!win || typeof window === 'undefined') return
    win.postMessage(payload, window.location.origin)
  }, [])

  // Listen to same-origin postMessage events from CmsPreviewBridge
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return
      const msg = event.data as Record<string, unknown> | null
      if (!msg || typeof msg !== 'object') return

      if (msg.type === 'CMS_PREVIEW_READY') {
        setPreviewReady(true)
        postToPreview({ type: 'CMS_SET_MODE', mode: previewMode })
        return
      }

      if (msg.type === 'CMS_SELECT_FIELD' && typeof msg.field === 'string') {
        const msgPage = typeof msg.page === 'string' ? msg.page : ''
        // If user clicked Header/Footer on another page, offer to switch or select if on global
        if (msgPage && msgPage !== state.pageId) {
          if (msgPage === 'global') {
            setFeedback({
              tone: 'info',
              message:
                'Header & Footer are shared site-wide. Switch to "Header & Footer" in the top page dropdown to edit them.',
            })
            return
          }
        }
        const sectionId = typeof msg.section === 'string' ? msg.section : null
        if (sectionId) setSelectedSectionId(sectionId)
        setSelectedFieldKey(msg.field)
        setMobilePanel('editor')
        setFeedback(null)
        return
      }

      if (msg.type === 'CMS_SELECT_SECTION' && typeof msg.section === 'string') {
        const msgPage = typeof msg.page === 'string' ? msg.page : ''
        if (msgPage && msgPage !== state.pageId) return
        setSelectedSectionId(msg.section)
        setSelectedFieldKey(null)
        setMobilePanel('editor')
      }
    }

    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [postToPreview, previewMode, state.pageId])

  // Sync Edit/Browse mode to iframe
  useEffect(() => {
    postToPreview({ type: 'CMS_SET_MODE', mode: previewMode })
  }, [previewMode, postToPreview])

  const handleFieldChange = (
    fullKey: string,
    value: string,
    fieldType: CmsFieldDefinition['type']
  ) => {
    setDraftValues((prev) => ({ ...prev, [fullKey]: value }))
    setFeedback(null)
    postToPreview({
      type: 'CMS_LIVE_UPDATE_FIELD',
      page: state.pageId,
      field: fullKey,
      fieldType,
      value,
    })
  }

  const refreshIframe = () => {
    setPreviewReady(false)
    setPreviewNonce((n) => n + 1)
  }

  const sendCmsMutation = async (body: Record<string, unknown>) => {
    const res = await fetch(`/api/admin/cms/${state.pageId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const json = (await res.json().catch(() => ({}))) as {
      success?: boolean
      data?: ResolvedCmsPageState
      error?: string
    }
    if (!res.ok || !json.success || !json.data) {
      throw new Error(json.error || 'Failed to save CMS changes')
    }
    return json.data
  }

  const handleSaveChanges = async () => {
    if (dirtyCount === 0) return
    setSaving(true)
    setFeedback(null)
    try {
      const updated = await sendCmsMutation({
        action: 'update_fields',
        fields: dirtyFields,
      })
      setState(updated)
      setDraftValues(updated.values)
      setFeedback({
        tone: 'success',
        message: `Saved ${dirtyCount} ${dirtyCount === 1 ? 'change' : 'changes'} — live on ${updated.publicPath}.`,
      })
      refreshIframe()
      router.refresh()
    } catch (err) {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Failed to save changes',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleDiscardChanges = () => {
    setDraftValues(state.values)
    setFeedback(null)
    refreshIframe()
  }

  const handleToggleVisibility = async (sec: ResolvedCmsSection) => {
    setMutatingSection(sec.id)
    setFeedback(null)
    try {
      const updated = await sendCmsMutation({
        action: 'toggle_visibility',
        sectionId: sec.id,
        isVisible: !sec.isVisible,
      })
      setState(updated)
      setFeedback({
        tone: 'success',
        message: sec.isVisible
          ? `"${sec.name}" hidden from the public website.`
          : `"${sec.name}" is now visible on the public website.`,
      })
      refreshIframe()
      router.refresh()
    } catch (err) {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Failed to update visibility',
      })
    } finally {
      setMutatingSection(null)
    }
  }

  const handleConfirmSoftDelete = async () => {
    if (!confirmSoftDelete) return
    const sec = confirmSoftDelete
    setMutatingSection(sec.id)
    setFeedback(null)
    try {
      const updated = await sendCmsMutation({
        action: 'soft_delete_section',
        sectionId: sec.id,
      })
      setState(updated)
      setConfirmSoftDelete(null)
      setTrashOpen(true)
      if (selectedSectionId === sec.id) {
        setSelectedSectionId(updated.sections.find((s) => !s.isDeleted)?.id ?? null)
        setSelectedFieldKey(null)
      }
      setFeedback({
        tone: 'success',
        message: `"${sec.name}" moved to Trash. Content and images are safely preserved.`,
      })
      refreshIframe()
      router.refresh()
    } catch (err) {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Failed to delete section',
      })
    } finally {
      setMutatingSection(null)
    }
  }

  const handleRestoreSection = async (sec: ResolvedCmsSection) => {
    setMutatingSection(sec.id)
    setFeedback(null)
    try {
      const updated = await sendCmsMutation({
        action: 'restore_section',
        sectionId: sec.id,
      })
      setState(updated)
      setSelectedSectionId(sec.id)
      setFeedback({
        tone: 'success',
        message: `"${sec.name}" restored to the page.`,
      })
      refreshIframe()
      router.refresh()
    } catch (err) {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Failed to restore section',
      })
    } finally {
      setMutatingSection(null)
    }
  }

  const handleConfirmPermDelete = async () => {
    if (!confirmPermDelete) return
    const sec = confirmPermDelete
    setMutatingSection(sec.id)
    setFeedback(null)
    try {
      const updated = await sendCmsMutation({
        action: 'permanent_delete_section',
        sectionId: sec.id,
        confirm: true,
      })
      setState(updated)
      setDraftValues(updated.values)
      setConfirmPermDelete(null)
      setFeedback({
        tone: 'success',
        message: `Saved content for "${sec.name}" cleared from Trash (uploaded image files were kept safe).`,
      })
      refreshIframe()
      router.refresh()
    } catch (err) {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Failed to clear section',
      })
    } finally {
      setMutatingSection(null)
    }
  }

  const persistSectionOrder = async (nextActiveOrderIds: string[]) => {
    const deletedIds = deletedSections.map((s) => s.id)
    const fullOrder = [...nextActiveOrderIds, ...deletedIds]
    setMutatingSection('__reorder')
    setFeedback(null)
    try {
      const updated = await sendCmsMutation({
        action: 'reorder_sections',
        order: fullOrder,
      })
      setState(updated)
      setFeedback({
        tone: 'success',
        message: 'Section order updated on the live website.',
      })
      refreshIframe()
      router.refresh()
    } catch (err) {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Failed to reorder sections',
      })
    } finally {
      setMutatingSection(null)
    }
  }

  const handleMoveSection = (index: number, delta: -1 | 1) => {
    const target = index + delta
    if (target < 0 || target >= activeSections.length) return
    if (!activeSections[index].reorderable || !activeSections[target].reorderable) return
    const next = [...activeSections]
    const [moved] = next.splice(index, 1)
    next.splice(target, 0, moved)
    void persistSectionOrder(next.map((s) => s.id))
  }

  const handleDropSection = (targetId: string) => {
    if (!dragSectionId || dragSectionId === targetId) {
      setDragSectionId(null)
      setDragOverSectionId(null)
      return
    }
    const fromIdx = activeSections.findIndex((s) => s.id === dragSectionId)
    const toIdx = activeSections.findIndex((s) => s.id === targetId)
    setDragSectionId(null)
    setDragOverSectionId(null)
    if (fromIdx < 0 || toIdx < 0) return
    if (!activeSections[fromIdx].reorderable || !activeSections[toIdx].reorderable) return
    const next = [...activeSections]
    const [moved] = next.splice(fromIdx, 1)
    next.splice(toIdx, 0, moved)
    void persistSectionOrder(next.map((s) => s.id))
  }

  const handleUploadImage = async (fullKey: string, file: File) => {
    setUploadingField(fullKey)
    setFeedback(null)
    try {
      const url = await uploadAdminImage(file)
      handleFieldChange(fullKey, url, 'image')
      setFeedback({
        tone: 'info',
        message: 'Image uploaded! Preview updated — click "Save Changes" to publish.',
      })
    } catch (err) {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Image upload failed',
      })
    } finally {
      setUploadingField(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleUploadTestimonialAvatar = async (
    fullKey: string,
    items: TestimonialItem[],
    index: number,
    file: File
  ) => {
    const uploadKey = `${fullKey}#${index}`
    setUploadingField(uploadKey)
    setFeedback(null)
    try {
      const url = await uploadAdminImage(file)
      const next = items.map((item, idx) =>
        idx === index ? { ...item, avatar: url } : item
      )
      handleFieldChange(fullKey, JSON.stringify(next), 'testimonials_list')
      setFeedback({
        tone: 'info',
        message: 'Author photo uploaded! Preview updated — click "Save Changes" to publish.',
      })
    } catch (err) {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Author photo upload failed',
      })
    } finally {
      setUploadingField(null)
    }
  }

  const toggleMediaLibrary = async (pickerKey: string) => {
    setMediaOpenForKey((prev) => (prev === pickerKey ? null : pickerKey))
    if (mediaItems.length > 0) return
    setMediaLoading(true)
    try {
      const res = await fetch('/api/admin/upload', { cache: 'no-store' })
      const json = (await res.json().catch(() => ({}))) as {
        success?: boolean
        data?: MediaLibraryItem[]
      }
      if (res.ok && json.success && Array.isArray(json.data)) {
        setMediaItems(json.data)
      }
    } finally {
      setMediaLoading(false)
    }
  }

  const selectSection = (sec: ResolvedCmsSection) => {
    setSelectedSectionId(sec.id)
    setSelectedFieldKey(null)
    postToPreview({ type: 'CMS_FOCUS_SECTION', sectionId: sec.id })
  }

  const focusField = (secId: string, fullKey: string) => {
    setSelectedSectionId(secId)
    setSelectedFieldKey(fullKey)
    postToPreview({ type: 'CMS_FOCUS_FIELD', field: fullKey })
  }

  const previewUrl = `${state.publicPath}?cmsPreview=1&v=${previewNonce}`

  const mainPages = CMS_PAGES.filter((p) => p.group === 'main')
  const servicePages = CMS_PAGES.filter((p) => p.group === 'services')
  const globalPages = CMS_PAGES.filter((p) => p.group === 'global')

  const renderFieldControl = (
    sec: ResolvedCmsSection,
    field: CmsFieldDefinition,
    isFocused = false
  ) => {
    const fullKey = `${sec.id}.${field.key}`
    const value = draftValues[fullKey] ?? ''
    const savedValue = state.values[fullKey] ?? ''
    const isDirty = value !== savedValue
    const isUploading = uploadingField === fullKey

    if (field.type === 'image') {
      return (
        <div
          key={fullKey}
          className={cn(
            'rounded-xl border p-3.5 space-y-3 transition-colors',
            isFocused
              ? 'bg-blue/[0.08] border-blue-light/40'
              : 'bg-[#18171b] border-white/[0.08]'
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => focusField(sec.id, fullKey)}
              className="text-left text-xs font-semibold text-text hover:text-blue-pale transition-colors"
            >
              {field.label}
            </button>
            <div className="flex items-center gap-1.5">
              {isDirty && (
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300">
                  Unsaved
                </span>
              )}
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-[#8E8C9E]">
                Image
              </span>
            </div>
          </div>

          {/* Current Image Preview */}
          <div className="relative rounded-lg overflow-hidden border border-white/[0.10] bg-[#111014] aspect-video flex items-center justify-center">
            {value ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={value}
                alt={field.label}
                className="max-w-full max-h-full object-contain"
              />
            ) : (
              <span className="text-xs text-[#6A6878]">No image set</span>
            )}
          </div>

          {/* Upload Replacement */}
          <div className="flex flex-wrap items-center gap-2">
            <label
              className={cn(
                'flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors border',
                'bg-blue/20 text-blue-pale border-blue-light/35 hover:bg-blue/30',
                isUploading && 'opacity-50 pointer-events-none'
              )}
            >
              <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              {isUploading ? 'Uploading…' : 'Upload replacement'}
              <input
                ref={isFocused ? fileInputRef : undefined}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="hidden"
                disabled={isUploading}
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  if (f) void handleUploadImage(fullKey, f)
                }}
              />
            </label>

            <button
              type="button"
              onClick={() => void toggleMediaLibrary(fullKey)}
              className="px-2.5 py-2 rounded-lg text-xs font-medium bg-card hover:bg-white/[0.08] border border-white/[0.08] text-text-secondary hover:text-text transition-colors"
            >
              Library
            </button>
          </div>

          {/* Media Library Picker */}
          {mediaOpenForKey === fullKey && (
            <div className="rounded-lg bg-[#141317] border border-white/[0.08] p-2.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-[#8E8C9E]">
                  Uploaded Media
                </span>
                <button
                  type="button"
                  onClick={() => setMediaOpenForKey(null)}
                  className="text-[11px] text-[#8E8C9E] hover:text-text"
                >
                  Close
                </button>
              </div>
              {mediaLoading ? (
                <p className="text-[11px] text-[#8E8C9E] py-3 text-center">Loading…</p>
              ) : mediaItems.length === 0 ? (
                <p className="text-[11px] text-[#8E8C9E] py-3 text-center">
                  No uploaded images yet.
                </p>
              ) : (
                <div className="grid grid-cols-3 gap-1.5 max-h-36 overflow-y-auto">
                  {mediaItems.map((m) => (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() => {
                        handleFieldChange(fullKey, m.url, 'image')
                        setMediaOpenForKey(null)
                      }}
                      className={cn(
                        'aspect-square rounded overflow-hidden border bg-black/40 hover:border-blue-light transition-colors',
                        value === m.url ? 'border-blue-light ring-1 ring-blue-light' : 'border-white/[0.08]'
                      )}
                      title={m.name}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={m.url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {isDirty && (
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => handleFieldChange(fullKey, savedValue, 'image')}
                className="text-[11px] text-[#8E8C9E] hover:text-text"
              >
                Revert image
              </button>
              <AdminButton
                size="sm"
                variant="primary"
                disabled={saving}
                onClick={handleSaveChanges}
              >
                {saving ? 'Saving…' : 'Save Changes'}
              </AdminButton>
            </div>
          )}
        </div>
      )
    }

    if (field.type === 'pills_list') {
      const items = parseDraftPills(value, field.defaultValue)
      const updateItems = (next: string[]) => {
        handleFieldChange(fullKey, JSON.stringify(next), 'pills_list')
      }

      return (
        <div
          key={fullKey}
          className={cn(
            'rounded-xl border p-3.5 space-y-3 transition-colors',
            isFocused
              ? 'bg-blue/[0.08] border-blue-light/40'
              : 'bg-[#18171b] border-white/[0.08]'
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => focusField(sec.id, fullKey)}
              className="text-left text-xs font-semibold text-text hover:text-blue-pale transition-colors"
            >
              {field.label}
            </button>
            <div className="flex items-center gap-1.5">
              {isDirty && (
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300">
                  Unsaved
                </span>
              )}
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-[#8E8C9E]">
                {items.length} {items.length === 1 ? 'pill' : 'pills'}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-[#8E8C9E]">
            Add, edit, reorder, or remove deliverable pills shown for this service.
          </p>

          <div className="space-y-2">
            {items.length === 0 && (
              <p className="text-[11px] text-[#6A6878] py-2 text-center rounded-lg border border-dashed border-white/[0.08]">
                No pills — click &quot;+ Add pill&quot; to add one.
              </p>
            )}
            {items.map((item, idx) => (
              <div
                key={`${fullKey}-pill-${idx}`}
                className="flex items-center gap-1.5 rounded-lg bg-[#141317] border border-white/[0.08] p-1.5"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-blue-light shrink-0 ml-1"
                />

                <input
                  type="text"
                  value={item}
                  onFocus={() => setSelectedFieldKey(fullKey)}
                  onChange={(e) => {
                    const next = items.map((row, i) =>
                      i === idx ? e.target.value : row
                    )
                    updateItems(next)
                  }}
                  placeholder="Pill label"
                  className={cn(
                    adminInputClass,
                    'py-1.5 px-2 text-xs flex-1 min-w-0'
                  )}
                />

                <div className="flex items-center shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => {
                      if (idx === 0) return
                      const next = [...items]
                      const [moved] = next.splice(idx, 1)
                      next.splice(idx - 1, 0, moved)
                      updateItems(next)
                    }}
                    title="Move up"
                    className="px-1 py-1 text-[11px] text-[#8E8C9E] hover:text-text disabled:opacity-25"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => {
                      if (idx === items.length - 1) return
                      const next = [...items]
                      const [moved] = next.splice(idx, 1)
                      next.splice(idx + 1, 0, moved)
                      updateItems(next)
                    }}
                    title="Move down"
                    className="px-1 py-1 text-[11px] text-[#8E8C9E] hover:text-text disabled:opacity-25"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = items.filter((_, i) => i !== idx)
                      updateItems(next)
                    }}
                    title="Remove pill"
                    className="px-1.5 py-1 text-xs text-[#8E8C9E] hover:text-red-pale"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              disabled={items.length >= 30}
              onClick={() => {
                updateItems([...items, 'New deliverable'])
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-blue/20 text-blue-pale border border-blue-light/30 hover:bg-blue/30 transition-colors disabled:opacity-40"
            >
              + Add pill
            </button>

            {isDirty && (
              <button
                type="button"
                onClick={() => handleFieldChange(fullKey, savedValue, 'pills_list')}
                className="text-[11px] text-[#8E8C9E] hover:text-text"
              >
                Revert
              </button>
            )}
          </div>
        </div>
      )
    }

    if (field.type === 'pricing_features') {
      const items = parseDraftPricingFeatures(value, field.defaultValue)
      const updateItems = (next: PricingFeatureItem[]) => {
        handleFieldChange(fullKey, JSON.stringify(next), 'pricing_features')
      }

      return (
        <div
          key={fullKey}
          className={cn(
            'rounded-xl border p-3.5 space-y-3 transition-colors',
            isFocused
              ? 'bg-blue/[0.08] border-blue-light/40'
              : 'bg-[#18171b] border-white/[0.08]'
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => focusField(sec.id, fullKey)}
              className="text-left text-xs font-semibold text-text hover:text-blue-pale transition-colors"
            >
              {field.label}
            </button>
            <div className="flex items-center gap-1.5">
              {isDirty && (
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300">
                  Unsaved
                </span>
              )}
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-[#8E8C9E]">
                {items.length} bullets
              </span>
            </div>
          </div>

          <p className="text-[11px] text-[#8E8C9E]">
            Click ✓ / – to toggle included status, edit text, reorder, or add/delete bullet points.
          </p>

          <div className="space-y-2">
            {items.map((item, idx) => (
              <div
                key={`${fullKey}-item-${idx}`}
                className="flex items-center gap-1.5 rounded-lg bg-[#141317] border border-white/[0.08] p-1.5"
              >
                <button
                  type="button"
                  title={item.included ? 'Included (click to mark excluded)' : 'Excluded (click to mark included)'}
                  onClick={() => {
                    const next = items.map((row, i) =>
                      i === idx ? { ...row, included: !row.included } : row
                    )
                    updateItems(next)
                  }}
                  className={cn(
                    'size-6 rounded-full shrink-0 flex items-center justify-center text-xs font-bold transition-colors',
                    item.included
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-white/[0.06] text-[#6A6878] border border-white/[0.08]'
                  )}
                >
                  {item.included ? '✓' : '–'}
                </button>

                <input
                  type="text"
                  value={item.text}
                  onFocus={() => setSelectedFieldKey(fullKey)}
                  onChange={(e) => {
                    const next = items.map((row, i) =>
                      i === idx ? { ...row, text: e.target.value } : row
                    )
                    updateItems(next)
                  }}
                  placeholder="Feature bullet text"
                  className={cn(
                    adminInputClass,
                    'py-1.5 px-2 text-xs flex-1 min-w-0',
                    !item.included && 'text-[#8E8C9E]'
                  )}
                />

                <div className="flex items-center shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => {
                      if (idx === 0) return
                      const next = [...items]
                      const [moved] = next.splice(idx, 1)
                      next.splice(idx - 1, 0, moved)
                      updateItems(next)
                    }}
                    title="Move up"
                    className="px-1 py-1 text-[11px] text-[#8E8C9E] hover:text-text disabled:opacity-25"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => {
                      if (idx === items.length - 1) return
                      const next = [...items]
                      const [moved] = next.splice(idx, 1)
                      next.splice(idx + 1, 0, moved)
                      updateItems(next)
                    }}
                    title="Move down"
                    className="px-1 py-1 text-[11px] text-[#8E8C9E] hover:text-text disabled:opacity-25"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = items.filter((_, i) => i !== idx)
                      updateItems(next)
                    }}
                    title="Delete bullet point"
                    className="px-1.5 py-1 text-xs text-[#8E8C9E] hover:text-red-pale"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              disabled={items.length >= 30}
              onClick={() => {
                updateItems([...items, { text: 'New feature included', included: true }])
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-blue/20 text-blue-pale border border-blue-light/30 hover:bg-blue/30 transition-colors disabled:opacity-40"
            >
              + Add bullet point
            </button>

            {isDirty && (
              <button
                type="button"
                onClick={() => handleFieldChange(fullKey, savedValue, 'pricing_features')}
                className="text-[11px] text-[#8E8C9E] hover:text-text"
              >
                Revert
              </button>
            )}
          </div>
        </div>
      )
    }

    if (field.type === 'testimonials_list') {
      const items = parseDraftTestimonials(value, field.defaultValue)
      const updateItems = (next: TestimonialItem[]) => {
        handleFieldChange(fullKey, JSON.stringify(next), 'testimonials_list')
      }

      return (
        <div
          key={fullKey}
          className={cn(
            'rounded-xl border p-3.5 space-y-3 transition-colors',
            isFocused
              ? 'bg-blue/[0.08] border-blue-light/40'
              : 'bg-[#18171b] border-white/[0.08]'
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => focusField(sec.id, fullKey)}
              className="text-left text-xs font-semibold text-text hover:text-blue-pale transition-colors"
            >
              {field.label}
            </button>
            <div className="flex items-center gap-1.5">
              {isDirty && (
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300">
                  Unsaved
                </span>
              )}
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-[#8E8C9E]">
                {items.length} total
              </span>
            </div>
          </div>

          <p className="text-[11px] text-[#8E8C9E]">
            Add or delete client testimonials, edit quote/author/role, and upload author photos.
          </p>

          <div className="space-y-3">
            {items.map((item, idx) => {
              const pickerKey = `${fullKey}#${idx}`
              const isUploadingAvatar = uploadingField === pickerKey
              const accentGrad =
                idx % 2 === 0
                  ? 'linear-gradient(135deg, #1A56C8, #4A7DE8)'
                  : 'linear-gradient(135deg, #E8231A, #F04840)'

              return (
                <div
                  key={item.id || `${fullKey}-${idx}`}
                  className="rounded-xl bg-[#141317] border border-white/[0.08] p-3 space-y-2.5"
                >
                  {/* Card Top Bar */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-text truncate">
                      #{idx + 1} {item.author || 'Untitled Testimonial'}
                    </span>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => {
                          if (idx === 0) return
                          const next = [...items]
                          const [moved] = next.splice(idx, 1)
                          next.splice(idx - 1, 0, moved)
                          updateItems(next)
                        }}
                        title="Move up"
                        className="px-1.5 py-0.5 rounded text-[11px] text-[#8E8C9E] hover:text-text hover:bg-white/[0.06] disabled:opacity-25"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={idx === items.length - 1}
                        onClick={() => {
                          if (idx === items.length - 1) return
                          const next = [...items]
                          const [moved] = next.splice(idx, 1)
                          next.splice(idx + 1, 0, moved)
                          updateItems(next)
                        }}
                        title="Move down"
                        className="px-1.5 py-0.5 rounded text-[11px] text-[#8E8C9E] hover:text-text hover:bg-white/[0.06] disabled:opacity-25"
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        disabled={items.length <= 1}
                        onClick={() => {
                          if (items.length <= 1) return
                          const next = items.filter((_, i) => i !== idx)
                          updateItems(next)
                        }}
                        title={items.length <= 1 ? 'Keep at least 1 testimonial' : 'Delete testimonial'}
                        className="px-1.5 py-0.5 rounded text-xs text-[#8E8C9E] hover:text-red-pale hover:bg-red/10 disabled:opacity-25"
                      >
                        ×
                      </button>
                    </div>
                  </div>

                  {/* Author Avatar Upload / Picker */}
                  <div className="flex items-center gap-2.5">
                    <div
                      className="size-11 rounded-full shrink-0 flex items-center justify-center font-heading font-bold text-white text-xs overflow-hidden border border-white/[0.12]"
                      style={{ background: accentGrad }}
                    >
                      {item.avatar ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={item.avatar}
                          alt={item.author || 'Author avatar'}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        authorInitials(item.author)
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-wrap items-center gap-1.5">
                      <label
                        className={cn(
                          'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium cursor-pointer transition-colors border',
                          'bg-blue/20 text-blue-pale border-blue-light/35 hover:bg-blue/30',
                          isUploadingAvatar && 'opacity-50 pointer-events-none'
                        )}
                      >
                        {isUploadingAvatar ? 'Uploading…' : item.avatar ? 'Replace photo' : 'Upload photo'}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          className="hidden"
                          disabled={isUploadingAvatar}
                          onChange={(e) => {
                            const f = e.target.files?.[0]
                            e.target.value = ''
                            if (f) void handleUploadTestimonialAvatar(fullKey, items, idx, f)
                          }}
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => void toggleMediaLibrary(pickerKey)}
                        className="px-2 py-1.5 rounded-lg text-[11px] font-medium bg-card hover:bg-white/[0.08] border border-white/[0.08] text-text-secondary hover:text-text transition-colors"
                      >
                        Library
                      </button>

                      {item.avatar && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = items.map((row, i) =>
                              i === idx ? { ...row, avatar: '' } : row
                            )
                            updateItems(next)
                          }}
                          className="px-2 py-1.5 rounded-lg text-[11px] text-[#8E8C9E] hover:text-red-pale transition-colors"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Inline Media Library Picker for this author */}
                  {mediaOpenForKey === pickerKey && (
                    <div className="rounded-lg bg-[#100f13] border border-white/[0.08] p-2 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium text-[#8E8C9E]">
                          Pick author photo
                        </span>
                        <button
                          type="button"
                          onClick={() => setMediaOpenForKey(null)}
                          className="text-[11px] text-[#8E8C9E] hover:text-text"
                        >
                          Close
                        </button>
                      </div>
                      {mediaLoading ? (
                        <p className="text-[11px] text-[#8E8C9E] py-2 text-center">Loading…</p>
                      ) : mediaItems.length === 0 ? (
                        <p className="text-[11px] text-[#8E8C9E] py-2 text-center">
                          No uploaded images yet.
                        </p>
                      ) : (
                        <div className="grid grid-cols-4 gap-1.5 max-h-32 overflow-y-auto">
                          {mediaItems.map((m) => (
                            <button
                              key={m.name}
                              type="button"
                              onClick={() => {
                                const next = items.map((row, i) =>
                                  i === idx ? { ...row, avatar: m.url } : row
                                )
                                updateItems(next)
                                setMediaOpenForKey(null)
                              }}
                              className={cn(
                                'aspect-square rounded overflow-hidden border bg-black/40 hover:border-blue-light transition-colors',
                                item.avatar === m.url
                                  ? 'border-blue-light ring-1 ring-blue-light'
                                  : 'border-white/[0.08]'
                              )}
                              title={m.name}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={m.url} alt="" className="w-full h-full object-cover" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Author Name + Role */}
                  <div className="grid grid-cols-1 gap-2">
                    <div>
                      <label className="block text-[10px] font-medium text-[#8E8C9E] mb-1">
                        Author Name
                      </label>
                      <input
                        type="text"
                        value={item.author}
                        onFocus={() => setSelectedFieldKey(fullKey)}
                        onChange={(e) => {
                          const next = items.map((row, i) =>
                            i === idx ? { ...row, author: e.target.value } : row
                          )
                          updateItems(next)
                        }}
                        placeholder="e.g. Sarah Chen"
                        className={cn(adminInputClass, 'py-1.5 text-xs')}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium text-[#8E8C9E] mb-1">
                        Role & Company
                      </label>
                      <input
                        type="text"
                        value={item.role}
                        onFocus={() => setSelectedFieldKey(fullKey)}
                        onChange={(e) => {
                          const next = items.map((row, i) =>
                            i === idx ? { ...row, role: e.target.value } : row
                          )
                          updateItems(next)
                        }}
                        placeholder="e.g. Creative Director, Momentum Agency"
                        className={cn(adminInputClass, 'py-1.5 text-xs')}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium text-[#8E8C9E] mb-1">
                        Testimonial Quote
                      </label>
                      <textarea
                        rows={3}
                        value={item.quote}
                        onFocus={() => setSelectedFieldKey(fullKey)}
                        onChange={(e) => {
                          const next = items.map((row, i) =>
                            i === idx ? { ...row, quote: e.target.value } : row
                          )
                          updateItems(next)
                        }}
                        placeholder="Write what the client said…"
                        className={cn(adminInputClass, 'py-1.5 text-xs leading-relaxed resize-y')}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              disabled={items.length >= 20}
              onClick={() => {
                updateItems([
                  ...items,
                  {
                    id: `t-${Date.now()}`,
                    quote: 'Working with BrightAnts made scaling our agency effortless.',
                    author: 'New Client',
                    role: 'Founder, Partner Agency',
                    avatar: '',
                  },
                ])
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-blue/20 text-blue-pale border border-blue-light/30 hover:bg-blue/30 transition-colors disabled:opacity-40"
            >
              + Add testimonial
            </button>

            {isDirty && (
              <button
                type="button"
                onClick={() => handleFieldChange(fullKey, savedValue, 'testimonials_list')}
                className="text-[11px] text-[#8E8C9E] hover:text-text"
              >
                Revert
              </button>
            )}
          </div>
        </div>
      )
    }

    return (
      <div
        key={fullKey}
        className={cn(
          'rounded-xl border p-3.5 space-y-2 transition-colors',
          isFocused
            ? 'bg-blue/[0.08] border-blue-light/40'
            : 'bg-[#18171b] border-white/[0.08]'
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={`cms-${fullKey}`}
            onClick={() => focusField(sec.id, fullKey)}
            className={cn(adminLabelClass, 'mb-0 cursor-pointer hover:text-text')}
          >
            {field.label}
          </label>
          {isDirty && (
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300">
              Unsaved
            </span>
          )}
        </div>

        {field.type === 'textarea' ? (
          <textarea
            id={`cms-${fullKey}`}
            rows={isFocused ? 5 : 3}
            value={value}
            onFocus={() => setSelectedFieldKey(fullKey)}
            onChange={(e) => handleFieldChange(fullKey, e.target.value, 'textarea')}
            placeholder={field.placeholder || field.defaultValue}
            className={cn(adminInputClass, 'py-2 text-xs leading-relaxed resize-y')}
          />
        ) : (
          <input
            id={`cms-${fullKey}`}
            type="text"
            value={value}
            onFocus={() => setSelectedFieldKey(fullKey)}
            onChange={(e) => handleFieldChange(fullKey, e.target.value, 'text')}
            placeholder={field.placeholder || field.defaultValue}
            className={cn(adminInputClass, 'py-2 text-xs')}
          />
        )}

        <div className="flex items-center justify-between text-[11px] text-[#7A7888]">
          <span className="tabular-nums">{value.length} chars</span>
          {isDirty && (
            <button
              type="button"
              onClick={() => handleFieldChange(fullKey, savedValue, field.type)}
              className="hover:text-text transition-colors"
            >
              Revert
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="h-dvh w-full bg-[#111014] text-text flex flex-col overflow-hidden">
      {/* ── Top Shopify-Style Editor Bar ──────────────────────────── */}
      <header className="h-14 shrink-0 bg-[#141317] border-b border-white/[0.08] px-3 sm:px-4 flex items-center justify-between gap-2 z-20">
        {/* Left: Back + Page Switcher */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            href="/admin/pages"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-text hover:bg-white/[0.06] border border-white/[0.08] shrink-0 transition-colors"
          >
            <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="hidden sm:inline">Pages</span>
          </Link>

          <div className="flex items-center gap-2 min-w-0">
            <select
              aria-label="Select website page to edit"
              value={state.pageId}
              onChange={(e) => {
                if (dirtyCount > 0) {
                  const ok = window.confirm(
                    'You have unsaved changes on this page. Switch pages anyway?'
                  )
                  if (!ok) return
                }
                router.push(`/admin/pages/${e.target.value}`)
              }}
              className="rounded-lg bg-[#1C1B20] border border-white/[0.12] px-2.5 py-1.5 text-xs font-medium text-text focus:outline-none focus:border-blue-light max-w-[180px] sm:max-w-[240px]"
            >
              <optgroup label="Core Website Pages">
                {mainPages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.publicPath})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Service Detail Pages">
                {servicePages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Site-Wide Layout">
                {globalPages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>

        {/* Center: Viewport + Mode Switcher */}
        <div className="hidden md:flex items-center gap-2">
          {/* Viewport */}
          <div className="inline-flex items-center rounded-lg bg-[#1C1B20] border border-white/[0.08] p-0.5">
            {(
              [
                { id: 'desktop', label: 'Desktop' },
                { id: 'tablet', label: 'Tablet' },
                { id: 'mobile', label: 'Mobile' },
              ] as const
            ).map((vp) => (
              <button
                key={vp.id}
                type="button"
                onClick={() => setViewport(vp.id)}
                className={cn(
                  'px-2.5 py-1 rounded-md text-xs font-medium transition-colors',
                  viewport === vp.id
                    ? 'bg-blue/25 text-blue-pale'
                    : 'text-[#8E8C9E] hover:text-text'
                )}
              >
                {vp.label}
              </button>
            ))}
          </div>

          {/* Edit vs Browse Mode */}
          <div className="inline-flex items-center rounded-lg bg-[#1C1B20] border border-white/[0.08] p-0.5">
            <button
              type="button"
              onClick={() => setPreviewMode('edit')}
              className={cn(
                'px-2.5 py-1 rounded-md text-xs font-medium transition-colors',
                previewMode === 'edit'
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'text-[#8E8C9E] hover:text-text'
              )}
            >
              Click-to-Edit
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('browse')}
              className={cn(
                'px-2.5 py-1 rounded-md text-xs font-medium transition-colors',
                previewMode === 'browse'
                  ? 'bg-white/[0.10] text-text'
                  : 'text-[#8E8C9E] hover:text-text'
              )}
            >
              Browse
            </button>
          </div>
        </div>

        {/* Right: Save Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {dirtyCount > 0 && (
            <>
              <span className="hidden xl:inline-flex">
                <StatusBadge tone="warning" dot>
                  {dirtyCount} unsaved
                </StatusBadge>
              </span>
              <AdminButton
                variant="ghost"
                size="sm"
                disabled={saving}
                onClick={handleDiscardChanges}
              >
                Discard
              </AdminButton>
            </>
          )}

          <AdminButton
            variant="primary"
            size="sm"
            disabled={saving || dirtyCount === 0}
            onClick={handleSaveChanges}
          >
            {saving ? 'Saving…' : 'Save Changes'}
          </AdminButton>

          <Link
            href={state.publicPath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-text hover:bg-white/[0.06] border border-white/[0.08] transition-colors"
            title={`Open live ${state.publicPath}`}
          >
            Live ↗
          </Link>
        </div>
      </header>

      {/* Mobile Panel Switcher */}
      <div className="flex lg:hidden items-center justify-around bg-[#141317] border-b border-white/[0.08] px-2 py-1.5 text-xs shrink-0">
        {(
          [
            { id: 'sections', label: `Sections (${activeSections.length})` },
            { id: 'preview', label: 'Preview' },
            { id: 'editor', label: dirtyCount > 0 ? `Editor (${dirtyCount})` : 'Editor' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMobilePanel(tab.id)}
            className={cn(
              'px-3 py-1 rounded-md font-medium',
              mobilePanel === tab.id
                ? 'bg-blue/20 text-blue-pale'
                : 'text-[#8E8C9E]'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div className="px-4 py-2 bg-[#141317] border-b border-white/[0.08] shrink-0">
          <AlertBanner
            tone={feedback.tone}
            message={feedback.message}
            onDismiss={() => setFeedback(null)}
          />
        </div>
      )}

      {/* ── 3-Panel Visual CMS Workspace ──────────────────────────── */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* A. LEFT SIDEBAR — Sections & Trash */}
        <aside
          className={cn(
            'w-full lg:w-72 shrink-0 bg-[#141317] border-r border-white/[0.08] flex flex-col min-h-0',
            mobilePanel === 'sections' ? 'flex' : 'hidden lg:flex'
          )}
        >
          <div className="px-4 py-3 border-b border-white/[0.08] flex items-center justify-between gap-2 shrink-0">
            <div>
              <h2 className="text-xs font-heading font-semibold uppercase tracking-wider text-text">
                Sections
              </h2>
              <p className="text-[11px] text-[#8E8C9E] mt-0.5">
                {activeSections.filter((s) => s.isVisible).length} visible ·{' '}
                {activeSections.filter((s) => !s.isVisible).length} hidden
              </p>
            </div>
            <span className="text-[10px] text-[#7A7888] font-mono">
              {state.publicPath}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
            {activeSections.map((sec, idx) => {
              const isSelected = selectedSectionId === sec.id
              const isBusy = mutatingSection === sec.id || mutatingSection === '__reorder'
              const isDragTarget = dragOverSectionId === sec.id && dragSectionId !== sec.id

              return (
                <div
                  key={sec.id}
                  draggable={sec.reorderable && !isBusy}
                  onDragStart={() => setDragSectionId(sec.id)}
                  onDragOver={(e) => {
                    if (!sec.reorderable) return
                    e.preventDefault()
                    setDragOverSectionId(sec.id)
                  }}
                  onDragLeave={() => setDragOverSectionId(null)}
                  onDrop={(e) => {
                    e.preventDefault()
                    handleDropSection(sec.id)
                  }}
                  onDragEnd={() => {
                    setDragSectionId(null)
                    setDragOverSectionId(null)
                  }}
                  className={cn(
                    'rounded-xl border transition-all',
                    isSelected
                      ? 'bg-blue/15 border-blue-light/35'
                      : 'bg-[#1A191E] border-white/[0.06] hover:border-white/[0.14]',
                    !sec.isVisible && 'opacity-70',
                    isDragTarget && 'ring-2 ring-blue-light'
                  )}
                >
                  <div className="flex items-center gap-2 px-2.5 py-2.5">
                    {/* Drag Handle */}
                    {sec.reorderable ? (
                      <span
                        title="Drag to reorder section"
                        className="text-[#6A6878] hover:text-text cursor-grab active:cursor-grabbing select-none text-xs px-0.5"
                      >
                        ⋮⋮
                      </span>
                    ) : (
                      <span className="w-3" />
                    )}

                    {/* Section Select Button */}
                    <button
                      type="button"
                      onClick={() => selectSection(sec)}
                      className="flex-1 min-w-0 text-left"
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className={cn(
                            'size-1.5 rounded-full shrink-0',
                            sec.isVisible ? 'bg-emerald-400' : 'bg-amber-400'
                          )}
                        />
                        <span className="text-xs font-semibold text-text truncate">
                          {sec.name}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#8E8C9E] truncate mt-0.5 pl-3">
                        {sec.isVisible ? 'Visible' : 'Hidden'} · {sec.fields.length} fields
                      </p>
                    </button>

                    {/* Quick Controls */}
                    <div className="flex items-center gap-0.5 shrink-0">
                      {sec.reorderable && (
                        <>
                          <button
                            type="button"
                            disabled={isBusy || idx === 0}
                            onClick={() => handleMoveSection(idx, -1)}
                            title="Move up"
                            aria-label={`Move ${sec.name} up`}
                            className="p-1 rounded text-[11px] text-[#8E8C9E] hover:text-text hover:bg-white/[0.06] disabled:opacity-25"
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            disabled={isBusy || idx === activeSections.length - 1}
                            onClick={() => handleMoveSection(idx, 1)}
                            title="Move down"
                            aria-label={`Move ${sec.name} down`}
                            className="p-1 rounded text-[11px] text-[#8E8C9E] hover:text-text hover:bg-white/[0.06] disabled:opacity-25"
                          >
                            ↓
                          </button>
                        </>
                      )}

                      {sec.hideable && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleToggleVisibility(sec)}
                          title={sec.isVisible ? 'Hide section' : 'Show section'}
                          aria-label={sec.isVisible ? `Hide ${sec.name}` : `Show ${sec.name}`}
                          className={cn(
                            'p-1 rounded transition-colors disabled:opacity-40',
                            sec.isVisible
                              ? 'text-[#8E8C9E] hover:text-amber-300 hover:bg-amber-500/10'
                              : 'text-amber-300 bg-amber-500/15 hover:bg-amber-500/25'
                          )}
                        >
                          {sec.isVisible ? (
                            <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          ) : (
                            <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                            </svg>
                          )}
                        </button>
                      )}

                      {sec.deletable && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmSoftDelete(sec)}
                          title="Move section to Trash"
                          aria-label={`Delete ${sec.name}`}
                          className="p-1 rounded text-[#8E8C9E] hover:text-red-pale hover:bg-red/10 transition-colors disabled:opacity-40"
                        >
                          <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Trash Drawer */}
          <div className="border-t border-white/[0.08] bg-[#111014] shrink-0">
            <button
              type="button"
              onClick={() => setTrashOpen((v) => !v)}
              className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-medium text-text-secondary hover:text-text transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <svg className="size-3.5 text-red-pale" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Trash ({deletedSections.length})
              </span>
              <span className="text-[11px]">{trashOpen ? '▾' : '▸'}</span>
            </button>

            {trashOpen && (
              <div className="px-3 pb-3 max-h-48 overflow-y-auto space-y-2">
                {deletedSections.length === 0 ? (
                  <p className="text-[11px] text-[#7A7888] px-1 py-2">
                    No deleted sections on this page.
                  </p>
                ) : (
                  deletedSections.map((sec) => (
                    <div
                      key={sec.id}
                      className="rounded-lg bg-[#1A191E] border border-red/20 p-2.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-text truncate">
                          {sec.name}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-red/15 text-red-pale">
                          Deleted
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={mutatingSection === sec.id}
                          onClick={() => handleRestoreSection(sec)}
                          className="flex-1 px-2 py-1 rounded-md text-[11px] font-medium bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                        >
                          Restore
                        </button>
                        <button
                          type="button"
                          disabled={mutatingSection === sec.id}
                          onClick={() => setConfirmPermDelete(sec)}
                          className="px-2 py-1 rounded-md text-[11px] font-medium bg-red/15 text-red-pale hover:bg-red/25 transition-colors"
                        >
                          Clear
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </aside>

        {/* B. CENTER AREA — Real Interactive Website Preview */}
        <main
          className={cn(
            'flex-1 min-w-0 bg-[#0C0B0E] flex flex-col items-center justify-center p-2 sm:p-4 overflow-hidden relative',
            mobilePanel === 'preview' ? 'flex' : 'hidden lg:flex'
          )}
        >
          <div
            className={cn(
              'h-full bg-[#1a191c] border border-white/[0.10] rounded-xl overflow-hidden shadow-2xl transition-all duration-300 relative',
              viewport === 'desktop' && 'w-full',
              viewport === 'tablet' && 'w-[768px] max-w-full',
              viewport === 'mobile' && 'w-[390px] max-w-full'
            )}
          >
            {!previewReady && (
              <div className="absolute inset-0 z-10 bg-[#141317]/80 flex items-center justify-center">
                <div className="flex items-center gap-2.5 text-xs text-text-secondary">
                  <span className="size-2.5 rounded-full bg-blue-light animate-ping" />
                  Loading live website preview…
                </div>
              </div>
            )}
            <iframe
              ref={iframeRef}
              key={`${state.pageId}-${previewNonce}`}
              src={previewUrl}
              title={`Live preview of ${state.name}`}
              className="w-full h-full border-0 bg-[#1a191c]"
            />
          </div>
        </main>

        {/* C. RIGHT SIDEBAR — Focused Content Editor (Text & Images Only) */}
        <aside
          className={cn(
            'w-full lg:w-80 xl:w-96 shrink-0 bg-[#141317] border-l border-white/[0.08] flex flex-col min-h-0',
            mobilePanel === 'editor' ? 'flex' : 'hidden lg:flex'
          )}
        >
          <div className="px-4 py-3 border-b border-white/[0.08] shrink-0">
            {selectedFieldMeta ? (
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => setSelectedFieldKey(null)}
                    className="text-[11px] text-blue-pale hover:underline"
                  >
                    ← {selectedFieldMeta.section.name}
                  </button>
                  <h2 className="text-sm font-heading font-semibold text-text truncate mt-0.5">
                    {selectedFieldMeta.field.label}
                  </h2>
                </div>
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-blue/20 text-blue-pale shrink-0">
                  {fieldTypeLabel(selectedFieldMeta.field.type)}
                </span>
              </div>
            ) : selectedSection ? (
              <div>
                <h2 className="text-sm font-heading font-semibold text-text">
                  {selectedSection.name}
                </h2>
                <p className="text-[11px] text-[#8E8C9E] mt-0.5">
                  {selectedSection.description}
                </p>
              </div>
            ) : (
              <div>
                <h2 className="text-sm font-heading font-semibold text-text">
                  Content Editor
                </h2>
                <p className="text-[11px] text-[#8E8C9E] mt-0.5">
                  Click any text or image in the preview to edit it.
                </p>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {selectedFieldMeta ? (
              <>
                {renderFieldControl(selectedFieldMeta.section, selectedFieldMeta.field, true)}

                {/* Quick jump to other fields in same section */}
                {selectedFieldMeta.section.fields.length > 1 && (
                  <div className="pt-3 border-t border-white/[0.08] space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8E8C9E]">
                      Other fields in {selectedFieldMeta.section.name}
                    </p>
                    <div className="space-y-1">
                      {selectedFieldMeta.section.fields.map((f) => {
                        const fk = `${selectedFieldMeta.section.id}.${f.key}`
                        const active = fk === selectedFieldMeta.fullKey
                        return (
                          <button
                            key={fk}
                            type="button"
                            onClick={() => focusField(selectedFieldMeta.section.id, fk)}
                            className={cn(
                              'w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs text-left transition-colors',
                              active
                                ? 'bg-blue/15 text-blue-pale font-medium'
                                : 'text-text-secondary hover:text-text hover:bg-white/[0.05]'
                            )}
                          >
                            <span className="truncate">{f.label}</span>
                            <span className="text-[10px] text-[#7A7888] shrink-0">
                              {fieldTypeLabel(f.type)}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </>
            ) : selectedSection ? (
              selectedSection.fields.map((field) =>
                renderFieldControl(selectedSection, field, false)
              )
            ) : (
              <div className="rounded-xl border border-dashed border-white/[0.12] p-6 text-center space-y-2">
                <p className="text-xs font-medium text-text">
                  Click directly on the website preview
                </p>
                <p className="text-[11px] text-[#8E8C9E] leading-relaxed">
                  Select any heading, paragraph, button label, FAQ, or image — or pick a section from the left sidebar to edit its text and images.
                </p>
              </div>
            )}
          </div>

          {/* Sticky Bottom Save Bar */}
          {dirtyCount > 0 && (
            <div className="p-3.5 border-t border-white/[0.08] bg-[#18171b] flex items-center justify-between gap-2 shrink-0">
              <span className="text-xs text-amber-300 font-medium">
                {dirtyCount} unsaved {dirtyCount === 1 ? 'edit' : 'edits'}
              </span>
              <div className="flex items-center gap-2">
                <AdminButton
                  variant="ghost"
                  size="sm"
                  disabled={saving}
                  onClick={handleDiscardChanges}
                >
                  Discard
                </AdminButton>
                <AdminButton
                  variant="primary"
                  size="sm"
                  disabled={saving}
                  onClick={handleSaveChanges}
                >
                  {saving ? 'Saving…' : 'Save Changes'}
                </AdminButton>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Soft Delete Confirmation Dialog */}
      <ConfirmDialog
        open={!!confirmSoftDelete}
        title="Delete section?"
        description={
          confirmSoftDelete
            ? `Remove "${confirmSoftDelete.name}" from the public ${state.name} page? It will be moved to Trash where you can restore it anytime — all text and images stay safe.`
            : ''
        }
        confirmLabel="Move to Trash"
        loading={mutatingSection === confirmSoftDelete?.id}
        onConfirm={handleConfirmSoftDelete}
        onCancel={() => setConfirmSoftDelete(null)}
      />

      {/* Permanent Clear Confirmation Dialog */}
      <ConfirmDialog
        open={!!confirmPermDelete}
        title="Permanently clear saved section content?"
        description={
          confirmPermDelete
            ? `Permanently delete all saved database edits for "${confirmPermDelete.name}"? Uploaded image files in storage will remain safe, and the section will stay removed unless restored to defaults.`
            : ''
        }
        confirmLabel="Clear Permanently"
        loading={mutatingSection === confirmPermDelete?.id}
        onConfirm={handleConfirmPermDelete}
        onCancel={() => setConfirmPermDelete(null)}
      />
    </div>
  )
}
