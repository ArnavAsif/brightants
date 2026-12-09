'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { cn, slugify } from '@/lib/utils'
import { uploadAdminImage } from '@/lib/admin-upload'
import {
  AdminButton,
  AdminCard,
  AdminLinkButton,
  AdminPageHeader,
  AdminSwitch,
  AlertBanner,
  ConfirmDialog,
  ImageUploadField,
  adminInputClass,
  adminLabelClass,
} from '@/components/admin/ui'

const CATEGORIES = [
  'Web Design',
  'UX Design',
  'CRO Test Design',
  'Shopify Development',
  'WordPress Development',
  'Design Systems',
  'SaaS Product Design',
  'Landing Page Design',
]

export interface PortfolioFormInitialData {
  id?: string
  title: string
  slug: string
  client: string
  category: string
  description: string
  challenge: string
  solution: string
  tags: string
  coverImage: string
  images?: string[]
  link: string
  featured: boolean
  order: number
  published: boolean
}

const DEFAULT_FORM: PortfolioFormInitialData = {
  title: '',
  slug: '',
  client: '',
  category: '',
  description: '',
  challenge: '',
  solution: '',
  tags: '',
  coverImage: '',
  images: [],
  link: '',
  featured: false,
  order: 0,
  published: true,
}

export default function PortfolioForm({
  initialData,
}: {
  initialData?: PortfolioFormInitialData
}) {
  const isEditing = Boolean(initialData?.id)
  const router = useRouter()

  const [form, setForm] = useState<PortfolioFormInitialData>({
    ...DEFAULT_FORM,
    ...(initialData ?? {}),
    images: initialData?.images ?? [],
  })
  const [slugTouched, setSlugTouched] = useState(isEditing)
  const [saving, setSaving] = useState(false)
  const [uploadingGallery, setUploadingGallery] = useState(false)
  const galleryInputRef = useRef<HTMLInputElement>(null)
  const [deleting, setDeleting] = useState(false)
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: 'error' | 'success'
    message: string
  } | null>(null)

  const update = <K extends keyof PortfolioFormInitialData>(
    key: K,
    value: PortfolioFormInitialData[K]
  ) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value }
      if (key === 'title' && !slugTouched) {
        next.slug = slugify(String(value))
      }
      return next
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setFeedback(null)

    const tagsArray = form.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)

    const payload = {
      title: form.title.trim(),
      slug: (form.slug || slugify(form.title)).trim(),
      client: form.client.trim(),
      category: form.category,
      description: form.description.trim(),
      challenge: form.challenge.trim() || null,
      solution: form.solution.trim() || null,
      tags: tagsArray,
      coverImage: form.coverImage.trim() || null,
      images: (form.images ?? []).filter(Boolean),
      link: form.link.trim() || null,
      featured: form.featured,
      order: Number.isFinite(form.order) && form.order >= 0 ? form.order : 0,
      published: form.published,
    }

    try {
      const url = isEditing
        ? `/api/portfolio/${initialData!.id}`
        : '/api/portfolio'
      const method = isEditing ? 'PATCH' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save portfolio project')
      }

      if (!isEditing) {
        router.push('/admin/portfolio')
        router.refresh()
        return
      }

      if (data.data?.slug) {
        setForm((prev) => ({ ...prev, slug: data.data.slug }))
      }
      setFeedback({ tone: 'success', message: 'Project changes saved.' })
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

  const handleDelete = async () => {
    if (!initialData?.id) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/portfolio/${initialData.id}`, {
        method: 'DELETE',
      })
      if (!res.ok) throw new Error('Failed to delete project')
      router.push('/admin/portfolio')
      router.refresh()
    } catch {
      setFeedback({ tone: 'error', message: 'Failed to delete project.' })
      setDeleting(false)
      setConfirmDeleteOpen(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <AdminPageHeader
        title={isEditing ? `Edit: ${form.title || 'Project'}` : 'New Portfolio Project'}
        description={
          isEditing
            ? `/work/${form.slug}`
            : 'Add a new client case study to your portfolio.'
        }
        backHref="/admin/portfolio"
        backLabel="All Portfolio Projects"
        actions={
          <>
            {isEditing && form.published && (
              <AdminLinkButton
                href={`/work/${form.slug}`}
                target="_blank"
                variant="ghost"
                size="sm"
              >
                View live ↗
              </AdminLinkButton>
            )}
            <AdminButton type="submit" variant="primary" size="sm" disabled={saving}>
              {saving
                ? 'Saving...'
                : isEditing
                  ? 'Save changes'
                  : 'Create project'}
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
        {/* Main content */}
        <div className="lg:col-span-8 space-y-6">
          <AdminCard className="p-5 sm:p-6 space-y-5">
            <h2 className="text-sm font-heading font-semibold text-text pb-3 border-b border-white/[0.08]">
              Project Overview
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="port-title" className={adminLabelClass}>
                  Project Title *
                </label>
                <input
                  id="port-title"
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => update('title', e.target.value)}
                  placeholder="Apex Commerce"
                  className={adminInputClass}
                />
              </div>

              <div>
                <label htmlFor="port-slug" className={adminLabelClass}>
                  URL Slug *
                </label>
                <input
                  id="port-slug"
                  type="text"
                  required
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true)
                    update('slug', e.target.value)
                  }}
                  placeholder="apex-commerce"
                  className={cn(adminInputClass, 'font-mono')}
                />
              </div>

              <div>
                <label htmlFor="port-client" className={adminLabelClass}>
                  Client Name *
                </label>
                <input
                  id="port-client"
                  type="text"
                  required
                  value={form.client}
                  onChange={(e) => update('client', e.target.value)}
                  placeholder="Apex Retail Group"
                  className={adminInputClass}
                />
              </div>

              <div>
                <label htmlFor="port-category" className={adminLabelClass}>
                  Category *
                </label>
                <select
                  id="port-category"
                  required
                  value={form.category}
                  onChange={(e) => update('category', e.target.value)}
                  className={adminInputClass}
                >
                  <option value="">Select category...</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="port-desc" className={adminLabelClass}>
                Summary Description *
              </label>
              <textarea
                id="port-desc"
                required
                rows={3}
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
                placeholder="Brief summary of the project scope and measurable outcomes..."
                className={cn(adminInputClass, 'resize-y')}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="port-tags" className={adminLabelClass}>
                  Tags (comma-separated)
                </label>
                <input
                  id="port-tags"
                  type="text"
                  value={form.tags}
                  onChange={(e) => update('tags', e.target.value)}
                  placeholder="Shopify, Headless, CRO, Liquid"
                  className={adminInputClass}
                />
              </div>
              <div>
                <label htmlFor="port-link" className={adminLabelClass}>
                  Live Project URL
                </label>
                <input
                  id="port-link"
                  type="url"
                  value={form.link}
                  onChange={(e) => update('link', e.target.value)}
                  placeholder="https://example.com"
                  className={adminInputClass}
                />
              </div>
            </div>
          </AdminCard>

          <AdminCard className="p-5 sm:p-6 space-y-5">
            <h2 className="text-sm font-heading font-semibold text-text pb-3 border-b border-white/[0.08]">
              Case Study Narrative
            </h2>
            <div>
              <label htmlFor="port-challenge" className={adminLabelClass}>
                The Challenge
              </label>
              <textarea
                id="port-challenge"
                rows={4}
                value={form.challenge}
                onChange={(e) => update('challenge', e.target.value)}
                placeholder="What problem did the client face before working with BrightAnts?"
                className={cn(adminInputClass, 'resize-y')}
              />
            </div>
            <div>
              <label htmlFor="port-solution" className={adminLabelClass}>
                Our Solution &amp; Results
              </label>
              <textarea
                id="port-solution"
                rows={4}
                value={form.solution}
                onChange={(e) => update('solution', e.target.value)}
                placeholder="How did BrightAnts solve it and what were the measurable results?"
                className={cn(adminInputClass, 'resize-y')}
              />
            </div>
          </AdminCard>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-5">
          <AdminCard className="p-5 space-y-4">
            <h2 className="text-xs font-semibold uppercase text-[#8E8C9E]">
              Visibility &amp; Ordering
            </h2>

            <AdminSwitch
              checked={form.published}
              onChange={(next) => update('published', next)}
              label="Published"
              description="Visible on the public /work portfolio page"
            />

            <div className="border-t border-white/[0.06] pt-4">
              <AdminSwitch
                checked={form.featured}
                onChange={(next) => update('featured', next)}
                label="Featured"
                description="Highlighted on the homepage showcase"
              />
            </div>

            <div className="border-t border-white/[0.06] pt-4">
              <label htmlFor="port-order" className={adminLabelClass}>
                Display Order (lower shows first)
              </label>
              <input
                id="port-order"
                type="number"
                min={0}
                max={9999}
                value={form.order}
                onChange={(e) => {
                  const parsed = parseInt(e.target.value, 10)
                  update('order', Number.isNaN(parsed) ? 0 : Math.max(0, parsed))
                }}
                className={cn(adminInputClass, 'tabular-nums')}
              />
            </div>
          </AdminCard>

          <AdminCard className="p-5">
            <h2 className="text-xs font-semibold uppercase text-[#8E8C9E] mb-3">
              Cover Image
            </h2>
            <ImageUploadField
              label="Project thumbnail"
              value={form.coverImage}
              onChange={(url) => update('coverImage', url)}
            />
          </AdminCard>

          <AdminCard className="p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-semibold uppercase text-[#8E8C9E]">
                Project Gallery ({(form.images ?? []).length})
              </h2>
              <button
                type="button"
                disabled={uploadingGallery}
                onClick={() => galleryInputRef.current?.click()}
                className="text-xs font-medium text-blue-pale hover:text-text disabled:opacity-50"
              >
                {uploadingGallery ? 'Uploading...' : '+ Add image'}
              </button>
              <input
                ref={galleryInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0]
                  if (!file) return
                  setUploadingGallery(true)
                  setFeedback(null)
                  try {
                    const url = await uploadAdminImage(file)
                    update('images', [...(form.images ?? []), url])
                  } catch (err) {
                    setFeedback({
                      tone: 'error',
                      message:
                        err instanceof Error ? err.message : 'Gallery upload failed',
                    })
                  } finally {
                    setUploadingGallery(false)
                    if (galleryInputRef.current) galleryInputRef.current.value = ''
                  }
                }}
              />
            </div>

            {(form.images ?? []).length === 0 ? (
              <p className="text-xs text-[#8E8C9E]">
                Optional showcase screenshots displayed on the case study page.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {(form.images ?? []).map((imgUrl, idx) => (
                  <div
                    key={`${imgUrl}-${idx}`}
                    className="relative group rounded-lg overflow-hidden border border-white/[0.10] bg-[#18171b] aspect-[16/10]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imgUrl}
                      alt={`Gallery image ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      aria-label="Remove gallery image"
                      onClick={() =>
                        update(
                          'images',
                          (form.images ?? []).filter((_, i) => i !== idx)
                        )
                      }
                      className="absolute top-1.5 right-1.5 size-6 rounded-md bg-black/75 text-white text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red transition-all"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </AdminCard>

          {isEditing && (
            <AdminCard className="p-5 border-red/20">
              <h2 className="text-xs font-semibold uppercase text-red-pale mb-2">
                Danger Zone
              </h2>
              <p className="text-xs text-text-secondary mb-4 text-pretty">
                Permanently remove this case study from the portfolio.
              </p>
              <AdminButton
                variant="danger"
                size="sm"
                className="w-full"
                onClick={() => setConfirmDeleteOpen(true)}
              >
                Delete project
              </AdminButton>
            </AdminCard>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={confirmDeleteOpen}
        title="Delete portfolio project?"
        description={`Permanently delete "${form.title || 'this project'}"? This cannot be undone.`}
        confirmLabel="Delete project"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </form>
  )
}
