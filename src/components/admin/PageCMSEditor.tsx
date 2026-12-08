'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  AdminButton,
  AdminCard,
  AdminLinkButton,
  AdminPageHeader,
  AlertBanner,
  ImageUploadField,
  StatusBadge,
  adminInputClass,
  adminLabelClass,
} from '@/components/admin/ui'

export interface CmsFieldDef {
  /** Storage key in "section.key" format */
  key: string
  label: string
  type?: 'text' | 'textarea' | 'image' | 'select'
  multiline?: boolean
  rows?: number
  placeholder?: string
  hint?: string
  defaultValue?: string
  options?: Array<{ label: string; value: string }>
  colSpan?: 1 | 2 | 3
}

export interface CmsGroupDef {
  title?: string
  columns?: 1 | 2 | 3
  fields: CmsFieldDef[]
}

export interface CmsSectionDef {
  id: string
  title: string
  description?: string
  groups: CmsGroupDef[]
}

export default function PageCMSEditor({
  pageKey,
  title,
  description,
  liveHref,
  sections,
  initialData,
}: {
  pageKey: 'home' | 'about' | 'services' | 'contact'
  title: string
  description: string
  liveHref: string
  sections: CmsSectionDef[]
  initialData: Record<string, string>
}) {
  const router = useRouter()

  const initialMerged = useMemo(() => {
    const merged: Record<string, string> = {}
    for (const sec of sections) {
      for (const grp of sec.groups) {
        for (const f of grp.fields) {
          merged[f.key] = initialData[f.key] ?? f.defaultValue ?? ''
        }
      }
    }
    return merged
  }, [sections, initialData])

  const [form, setForm] = useState<Record<string, string>>(initialMerged)
  const [savedSnapshot, setSavedSnapshot] = useState<Record<string, string>>(initialMerged)
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id ?? '')
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: 'success' | 'error'
    message: string
  } | null>(null)

  const dirtyCount = useMemo(() => {
    let count = 0
    for (const key of Object.keys(form)) {
      if ((form[key] ?? '') !== (savedSnapshot[key] ?? '')) count++
    }
    return count
  }, [form, savedSnapshot])

  const activeSection =
    sections.find((s) => s.id === activeSectionId) ?? sections[0]

  const updateField = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setFeedback(null)
  }

  const handleSave = async () => {
    setSaving(true)
    setFeedback(null)
    try {
      const res = await fetch(`/api/admin/page-content/${pageKey}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sections: form }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save page content')
      }
      setSavedSnapshot({ ...form })
      setFeedback({
        tone: 'success',
        message: `Saved ${data.updated ?? Object.keys(form).length} fields for ${title}.`,
      })
      router.refresh()
    } catch (err) {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Something went wrong',
      })
    } finally {
      setSaving(false)
    }
  }

  const sectionFieldCount = (sec: CmsSectionDef) =>
    sec.groups.reduce((sum, g) => sum + g.fields.length, 0)

  const sectionDirtyCount = (sec: CmsSectionDef) => {
    let count = 0
    for (const grp of sec.groups) {
      for (const f of grp.fields) {
        if ((form[f.key] ?? '') !== (savedSnapshot[f.key] ?? '')) count++
      }
    }
    return count
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={title}
        description={description}
        backHref="/admin/pages"
        backLabel="All Site Pages"
        actions={
          <>
            {dirtyCount > 0 && (
              <StatusBadge tone="warning" dot>
                {dirtyCount} unsaved {dirtyCount === 1 ? 'change' : 'changes'}
              </StatusBadge>
            )}
            <AdminLinkButton
              href={liveHref}
              target="_blank"
              variant="ghost"
              size="sm"
            >
              View live ↗
            </AdminLinkButton>
            <AdminButton
              variant="primary"
              size="sm"
              disabled={saving}
              onClick={handleSave}
            >
              {saving ? 'Saving...' : 'Save all changes'}
            </AdminButton>
          </>
        }
      />

      {feedback && (
        <AlertBanner
          tone={feedback.tone}
          message={feedback.message}
          onDismiss={() => setFeedback(null)}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Section switcher sidebar */}
        <div className="lg:col-span-3">
          <AdminCard className="p-2.5 lg:sticky lg:top-24">
            <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase text-[#8E8C9E]">
              Sections
            </div>
            <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
              {sections.map((sec) => {
                const active = sec.id === activeSection?.id
                const secDirty = sectionDirtyCount(sec)
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveSectionId(sec.id)}
                    className={cn(
                      'flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors whitespace-nowrap lg:w-full',
                      active
                        ? 'bg-blue/15 text-blue-pale border border-blue-light/30'
                        : 'text-text-secondary hover:text-text hover:bg-white/[0.05] border border-transparent'
                    )}
                  >
                    <span className="truncate">{sec.title}</span>
                    <span className="flex items-center gap-1.5 shrink-0 tabular-nums">
                      {secDirty > 0 && (
                        <span
                          className="size-1.5 rounded-full bg-amber-400"
                          title={`${secDirty} unsaved`}
                        />
                      )}
                      <span className="text-[11px] opacity-70">
                        {sectionFieldCount(sec)}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </AdminCard>
        </div>

        {/* Active section editor */}
        {activeSection && (
          <div className="lg:col-span-9 space-y-5">
            <AdminCard className="p-5 sm:p-6 space-y-6">
              <div className="pb-4 border-b border-white/[0.08]">
                <h2 className="text-base font-heading font-semibold text-text">
                  {activeSection.title}
                </h2>
                {activeSection.description && (
                  <p className="text-xs text-text-secondary mt-1 text-pretty">
                    {activeSection.description}
                  </p>
                )}
              </div>

              <div className="space-y-5">
                {activeSection.groups.map((grp, gIdx) => {
                  const gridCls =
                    grp.columns === 3
                      ? 'grid grid-cols-1 sm:grid-cols-3 gap-4'
                      : grp.columns === 2
                        ? 'grid grid-cols-1 sm:grid-cols-2 gap-4'
                        : 'space-y-4'

                  const content = (
                    <div className={gridCls}>
                      {grp.fields.map((field) => {
                        const spanCls =
                          field.colSpan === 3
                            ? 'sm:col-span-3'
                            : field.colSpan === 2
                              ? 'sm:col-span-2'
                              : ''

                        if (field.type === 'image') {
                          return (
                            <div key={field.key} className={spanCls}>
                              <ImageUploadField
                                label={field.label}
                                value={form[field.key] ?? ''}
                                onChange={(url) => updateField(field.key, url)}
                                hint={field.hint}
                              />
                            </div>
                          )
                        }

                        return (
                          <div key={field.key} className={spanCls}>
                            <label
                              htmlFor={`cms-${field.key}`}
                              className={adminLabelClass}
                            >
                              {field.label}
                            </label>
                            {field.hint && (
                              <p className="text-[11px] text-[#8E8C9E] mb-1.5">
                                {field.hint}
                              </p>
                            )}
                            {field.type === 'select' ? (
                              <select
                                id={`cms-${field.key}`}
                                value={form[field.key] ?? ''}
                                onChange={(e) => updateField(field.key, e.target.value)}
                                className={adminInputClass}
                              >
                                {(field.options ?? []).map((opt) => (
                                  <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            ) : field.type === 'textarea' || field.multiline ? (
                              <textarea
                                id={`cms-${field.key}`}
                                rows={field.rows ?? 3}
                                value={form[field.key] ?? ''}
                                onChange={(e) => updateField(field.key, e.target.value)}
                                placeholder={field.placeholder}
                                className={cn(adminInputClass, 'resize-y')}
                              />
                            ) : (
                              <input
                                id={`cms-${field.key}`}
                                type="text"
                                value={form[field.key] ?? ''}
                                onChange={(e) => updateField(field.key, e.target.value)}
                                placeholder={field.placeholder}
                                className={adminInputClass}
                              />
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )

                  if (grp.title) {
                    return (
                      <div
                        key={gIdx}
                        className="rounded-xl bg-card/60 border border-white/[0.07] p-4 space-y-3"
                      >
                        <h3 className="text-xs font-semibold uppercase text-[#8E8C9E]">
                          {grp.title}
                        </h3>
                        {content}
                      </div>
                    )
                  }

                  return <div key={gIdx}>{content}</div>
                })}
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
                <p className="text-xs text-[#8E8C9E]">
                  Changes across all sections are saved together.
                </p>
                <AdminButton
                  variant="primary"
                  size="md"
                  disabled={saving}
                  onClick={handleSave}
                >
                  {saving ? 'Saving...' : 'Save all changes'}
                </AdminButton>
              </div>
            </AdminCard>
          </div>
        )}
      </div>
    </div>
  )
}
