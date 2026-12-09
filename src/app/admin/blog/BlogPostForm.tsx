'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { cn, readTime, slugify } from '@/lib/utils'
import {
  AdminButton,
  AdminCard,
  AdminLinkButton,
  AdminPageHeader,
  AlertBanner,
  ConfirmDialog,
  ImageUploadField,
  StatusBadge,
  adminInputClass,
  adminLabelClass,
} from '@/components/admin/ui'

const RichTextEditor = dynamic(
  () => import('@/components/admin/RichTextEditor'),
  {
    ssr: false,
    loading: () => (
      <div className="h-[420px] rounded-xl border border-white/[0.10] bg-card animate-pulse" />
    ),
  }
)

const CATEGORIES = [
  'Insights',
  'Strategy',
  'Design',
  'CRO',
  'Development',
  'Design Systems',
  'UX',
]

export interface BlogFormInitialData {
  id?: string
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  category: string
  published: boolean
  seoTitle: string
  seoDesc: string
  author: string
  readTime: number
  publishedAt?: string | null
}

const DEFAULT_FORM: BlogFormInitialData = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  coverImage: '',
  category: 'Insights',
  published: false,
  seoTitle: '',
  seoDesc: '',
  author: 'BrightAnts Team',
  readTime: 5,
  publishedAt: null,
}

export default function BlogPostForm({
  initialData,
}: {
  initialData?: BlogFormInitialData
}) {
  const isEditing = Boolean(initialData?.id)
  const router = useRouter()

  const [form, setForm] = useState<BlogFormInitialData>(
    initialData ?? DEFAULT_FORM
  )
  const [slugTouched, setSlugTouched] = useState(isEditing)
  const [readTimeTouched, setReadTimeTouched] = useState(isEditing)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: 'error' | 'success'
    message: string
  } | null>(null)

  const updateField = <K extends keyof BlogFormInitialData>(
    field: K,
    value: BlogFormInitialData[K]
  ) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value }
      if (field === 'title' && !slugTouched) {
        next.slug = slugify(String(value))
      }
      if (field === 'content' && !readTimeTouched) {
        next.readTime = readTime(String(value))
      }
      return next
    })
  }

  const save = async (nextPublish?: boolean) => {
    if (!form.title.trim()) {
      setFeedback({ tone: 'error', message: 'Post title is required.' })
      return
    }
    const plainContent = form.content.replace(/<[^>]*>/g, '').trim()
    const hasEmbeddedImage = /<img\b/i.test(form.content)
    if (!plainContent && !hasEmbeddedImage) {
      setFeedback({ tone: 'error', message: 'Post content cannot be empty.' })
      return
    }

    setSaving(true)
    setFeedback(null)

    const published =
      nextPublish !== undefined ? nextPublish : form.published
    const publishedAt =
      nextPublish === true
        ? form.publishedAt || new Date().toISOString()
        : form.publishedAt ?? null

    const payload = {
      title: form.title.trim(),
      slug: (form.slug || slugify(form.title)).trim(),
      excerpt: form.excerpt.trim(),
      content: form.content,
      coverImage: form.coverImage.trim() || null,
      category: form.category,
      published,
      seoTitle: form.seoTitle.trim() || null,
      seoDesc: form.seoDesc.trim() || null,
      author: form.author.trim() || 'BrightAnts Team',
      readTime: Number.isFinite(form.readTime) && form.readTime > 0 ? form.readTime : 5,
      publishedAt,
    }

    try {
      const url = isEditing ? `/api/blog/${initialData!.id}` : '/api/blog'
      const method = isEditing ? 'PATCH' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save post')
      }

      if (!isEditing) {
        router.push('/admin/blog')
        router.refresh()
        return
      }

      setForm((prev) => ({
        ...prev,
        slug: data.data?.slug ?? prev.slug,
        published,
        publishedAt,
      }))
      setFeedback({
        tone: 'success',
        message:
          nextPublish === true
            ? 'Post published and live on the website.'
            : nextPublish === false
              ? 'Post unpublished and moved to drafts.'
              : 'Changes saved.',
      })
      router.refresh()
    } catch (err) {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Failed to save post',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!initialData?.id) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/blog/${initialData.id}`, {
        method: 'DELETE',
      })
      if (!res.ok) throw new Error('Failed to delete post')
      router.push('/admin/blog')
      router.refresh()
    } catch {
      setFeedback({ tone: 'error', message: 'Could not delete post.' })
      setDeleting(false)
      setConfirmDeleteOpen(false)
    }
  }

  const previewTitle = form.seoTitle.trim() || form.title.trim() || 'Untitled post'
  const previewDesc =
    form.seoDesc.trim() ||
    form.excerpt.trim() ||
    'Add an excerpt or meta description to preview how this article appears in search results.'
  const previewSlug = form.slug.trim() || 'post-slug'

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={isEditing ? 'Edit Blog Post' : 'New Blog Post'}
        description={
          isEditing
            ? `/blog/${form.slug}`
            : 'Write, format, and optimize a new article for BrightAnts.'
        }
        backHref="/admin/blog"
        backLabel="All Blog Posts"
        actions={
          <>
            {isEditing && form.published && (
              <AdminLinkButton
                href={`/blog/${form.slug}`}
                target="_blank"
                variant="ghost"
                size="sm"
              >
                View live ↗
              </AdminLinkButton>
            )}
            <AdminButton
              variant="secondary"
              size="sm"
              disabled={saving}
              onClick={() => save(isEditing ? undefined : false)}
            >
              {saving ? 'Saving...' : isEditing ? 'Save changes' : 'Save draft'}
            </AdminButton>
            {isEditing && form.published ? (
              <AdminButton
                variant="warning"
                size="sm"
                disabled={saving}
                onClick={() => save(false)}
              >
                Unpublish
              </AdminButton>
            ) : (
              <AdminButton
                variant="primary"
                size="sm"
                disabled={saving}
                onClick={() => save(true)}
              >
                {saving ? 'Publishing...' : 'Publish'}
              </AdminButton>
            )}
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
        {/* Main editor column */}
        <div className="lg:col-span-8 space-y-5">
          <AdminCard className="p-5 sm:p-6 space-y-5">
            <div>
              <label htmlFor="blog-title" className={adminLabelClass}>
                Title *
              </label>
              <input
                id="blog-title"
                type="text"
                value={form.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="Write a compelling headline..."
                className={cn(adminInputClass, 'text-base font-heading font-semibold')}
              />
            </div>

            <div>
              <label htmlFor="blog-slug" className={adminLabelClass}>
                URL Slug
              </label>
              <div className="flex items-center rounded-lg bg-[#18171b] border border-white/[0.10] focus-within:border-blue-light focus-within:ring-2 focus-within:ring-blue-light/20 overflow-hidden">
                <span className="px-3 text-xs text-[#8E8C9E] bg-card border-r border-white/[0.08] py-2.5 select-none">
                  /blog/
                </span>
                <input
                  id="blog-slug"
                  type="text"
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true)
                    updateField('slug', e.target.value)
                  }}
                  placeholder="your-article-slug"
                  className="w-full bg-transparent px-3 py-2.5 text-sm font-mono text-text placeholder:text-[#7c7a8c] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="blog-excerpt" className={adminLabelClass}>
                Excerpt
              </label>
              <textarea
                id="blog-excerpt"
                rows={2}
                value={form.excerpt}
                onChange={(e) => updateField('excerpt', e.target.value)}
                placeholder="Short summary shown on the blog index and social previews..."
                className={cn(adminInputClass, 'resize-y')}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-text-secondary">
                  Article Content *
                </label>
                <span className="text-xs text-[#8E8C9E] tabular-nums">
                  Est. {form.readTime} min read
                </span>
              </div>
              <RichTextEditor
                content={form.content}
                onChange={(html) => updateField('content', html)}
              />
            </div>
          </AdminCard>
        </div>

        {/* Sidebar metadata column */}
        <div className="lg:col-span-4 space-y-5">
          {/* Status & Details */}
          <AdminCard className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase text-[#8E8C9E]">
                Post Details
              </h2>
              <StatusBadge tone={form.published ? 'success' : 'neutral'} dot>
                {form.published ? 'Published' : 'Draft'}
              </StatusBadge>
            </div>

            <div>
              <label htmlFor="blog-category" className={adminLabelClass}>
                Category
              </label>
              <select
                id="blog-category"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
                className={adminInputClass}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="blog-author" className={adminLabelClass}>
                Author
              </label>
              <input
                id="blog-author"
                type="text"
                value={form.author}
                onChange={(e) => updateField('author', e.target.value)}
                className={adminInputClass}
              />
            </div>

            <div>
              <label htmlFor="blog-readtime" className={adminLabelClass}>
                Read time (minutes)
              </label>
              <input
                id="blog-readtime"
                type="number"
                min={1}
                max={120}
                value={form.readTime}
                onChange={(e) => {
                  setReadTimeTouched(true)
                  const parsed = parseInt(e.target.value, 10)
                  updateField('readTime', Number.isNaN(parsed) ? 1 : parsed)
                }}
                className={cn(adminInputClass, 'tabular-nums')}
              />
            </div>
          </AdminCard>

          {/* Cover Image */}
          <AdminCard className="p-5">
            <h2 className="text-xs font-semibold uppercase text-[#8E8C9E] mb-3">
              Featured Image
            </h2>
            <ImageUploadField
              label="Cover image"
              value={form.coverImage}
              onChange={(url) => updateField('coverImage', url)}
            />
          </AdminCard>

          {/* SEO */}
          <AdminCard className="p-5 space-y-4">
            <h2 className="text-xs font-semibold uppercase text-[#8E8C9E]">
              SEO &amp; Search Preview
            </h2>

            <div className="rounded-lg bg-[#18171b] border border-white/[0.08] p-3.5 space-y-1">
              <p className="text-[11px] text-emerald-400 truncate">
                brightants.com/blog/{previewSlug}
              </p>
              <p className="text-sm font-medium text-blue-pale line-clamp-1">
                {previewTitle}
              </p>
              <p className="text-xs text-text-secondary line-clamp-2">
                {previewDesc}
              </p>
            </div>

            <div>
              <label htmlFor="blog-seo-title" className={adminLabelClass}>
                SEO Title
              </label>
              <input
                id="blog-seo-title"
                type="text"
                value={form.seoTitle}
                onChange={(e) => updateField('seoTitle', e.target.value)}
                placeholder="Defaults to post title"
                className={adminInputClass}
              />
            </div>

            <div>
              <label htmlFor="blog-seo-desc" className={adminLabelClass}>
                Meta Description
              </label>
              <textarea
                id="blog-seo-desc"
                rows={3}
                value={form.seoDesc}
                onChange={(e) => updateField('seoDesc', e.target.value)}
                placeholder="Defaults to excerpt"
                className={cn(adminInputClass, 'resize-y')}
              />
            </div>
          </AdminCard>

          {isEditing && (
            <AdminCard className="p-5 border-red/20">
              <h2 className="text-xs font-semibold uppercase text-red-pale mb-2">
                Danger Zone
              </h2>
              <p className="text-xs text-text-secondary mb-4 text-pretty">
                Permanently remove this post from your blog.
              </p>
              <AdminButton
                variant="danger"
                size="sm"
                className="w-full"
                onClick={() => setConfirmDeleteOpen(true)}
              >
                Delete post
              </AdminButton>
            </AdminCard>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={confirmDeleteOpen}
        title="Delete this blog post?"
        description={`Permanently delete "${form.title || 'this post'}"? This cannot be undone.`}
        confirmLabel="Delete post"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </div>
  )
}
