'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { cn, formatDateShort } from '@/lib/utils'
import {
  AdminButton,
  AdminCard,
  AdminLinkButton,
  AdminPageHeader,
  AlertBanner,
  ConfirmDialog,
  EmptyState,
  StatusBadge,
  adminInputClass,
} from '@/components/admin/ui'

export interface SerializedBlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  category: string
  published: boolean
  author: string
  readTime: number
  coverImage: string | null
  updatedAt: string
  publishedAt: string | null
}

type StatusTab = 'all' | 'published' | 'draft'

export default function BlogListClient({
  initialPosts,
}: {
  initialPosts: SerializedBlogPost[]
}) {
  const router = useRouter()
  const [posts, setPosts] = useState<SerializedBlogPost[]>(initialPosts)
  const [statusFilter, setStatusFilter] = useState<StatusTab>('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<SerializedBlogPost | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  const categories = useMemo(() => {
    const set = new Set(posts.map((p) => p.category).filter(Boolean))
    return Array.from(set).sort()
  }, [posts])

  const counts = useMemo(() => {
    const published = posts.filter((p) => p.published).length
    return {
      all: posts.length,
      published,
      draft: posts.length - published,
    }
  }, [posts])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return posts.filter((post) => {
      if (statusFilter === 'published' && !post.published) return false
      if (statusFilter === 'draft' && post.published) return false
      if (categoryFilter !== 'all' && post.category !== categoryFilter) return false
      if (!q) return true
      return (
        post.title.toLowerCase().includes(q) ||
        post.slug.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q)
      )
    })
  }, [posts, statusFilter, categoryFilter, search])

  const togglePublish = async (post: SerializedBlogPost) => {
    setBusyId(post.id)
    setError('')
    const nextPublished = !post.published
    try {
      const res = await fetch(`/api/blog/${post.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          published: nextPublished,
          publishedAt: nextPublished
            ? post.publishedAt || new Date().toISOString()
            : null,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Failed to update post')
      setPosts((prev) =>
        prev.map((p) =>
          p.id === post.id
            ? {
                ...p,
                published: nextPublished,
                publishedAt: nextPublished
                  ? p.publishedAt || new Date().toISOString()
                  : null,
              }
            : p
        )
      )
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update post')
    } finally {
      setBusyId(null)
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    setError('')
    try {
      const res = await fetch(`/api/blog/${deleteTarget.id}`, {
        method: 'DELETE',
      })
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error(d.error || 'Failed to delete post')
      }
      setPosts((prev) => prev.filter((p) => p.id !== deleteTarget.id))
      setDeleteTarget(null)
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete post')
    } finally {
      setDeleting(false)
    }
  }

  const tabs: Array<{ key: StatusTab; label: string; count: number }> = [
    { key: 'all', label: 'All posts', count: counts.all },
    { key: 'published', label: 'Published', count: counts.published },
    { key: 'draft', label: 'Drafts', count: counts.draft },
  ]

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Blog Posts"
        description={`${counts.all} total · ${counts.published} published · ${counts.draft} drafts`}
        actions={
          <AdminLinkButton href="/admin/blog/new" variant="primary" size="md">
            + New post
          </AdminLinkButton>
        }
      />

      {error && (
        <AlertBanner tone="error" message={error} onDismiss={() => setError('')} />
      )}

      {/* Filter & search bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tab) => {
            const active = statusFilter === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors',
                  active
                    ? 'bg-blue/15 text-blue-pale border-blue-light/35'
                    : 'bg-surface text-text-secondary border-white/[0.08] hover:text-text hover:border-white/[0.16]'
                )}
              >
                <span>{tab.label}</span>
                <span className="tabular-nums opacity-75">{tab.count}</span>
              </button>
            )
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          {categories.length > 0 && (
            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg bg-[#18171b] border border-white/[0.10] px-3 py-2 text-xs text-text focus:outline-none focus:border-blue-light"
            >
              <option value="all">All categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          )}
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts..."
            aria-label="Search blog posts"
            className={cn(adminInputClass, 'py-2 sm:w-64')}
          />
        </div>
      </div>

      {/* Posts List */}
      <AdminCard className="overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            title={posts.length === 0 ? 'No blog posts yet' : 'No matching posts'}
            description={
              posts.length === 0
                ? 'Write and publish your first article to start growing your blog.'
                : 'Try adjusting your search query or clearing your filters.'
            }
            action={
              posts.length === 0 ? (
                <AdminLinkButton href="/admin/blog/new" size="sm">
                  + Write first post
                </AdminLinkButton>
              ) : (
                <AdminButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setSearch('')
                    setStatusFilter('all')
                    setCategoryFilter('all')
                  }}
                >
                  Reset filters
                </AdminButton>
              )
            }
          />
        ) : (
          <div className="divide-y divide-white/[0.06]">
            {filtered.map((post) => (
              <div
                key={post.id}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 py-4 hover:bg-white/[0.025] transition-colors"
              >
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  {/* Cover thumb or clean badge */}
                  {post.coverImage ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={post.coverImage}
                      alt=""
                      className="size-12 rounded-lg object-cover border border-white/[0.10] shrink-0"
                    />
                  ) : (
                    <div className="size-12 rounded-lg bg-card border border-white/[0.08] flex items-center justify-center text-xs font-heading font-bold text-blue-pale shrink-0">
                      {post.category.slice(0, 2).toUpperCase()}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/admin/blog/${post.id}`}
                      className="block text-sm font-semibold text-text hover:text-blue-pale transition-colors truncate"
                    >
                      {post.title}
                    </Link>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1 text-xs text-text-secondary">
                      <span className="px-2 py-0.5 rounded bg-card border border-white/[0.08] text-[11px]">
                        {post.category}
                      </span>
                      <span className="tabular-nums">{post.readTime} min read</span>
                      <span className="text-[#8E8C9E]">·</span>
                      <span className="text-[#8E8C9E] tabular-nums">
                        Updated {formatDateShort(post.updatedAt)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 md:shrink-0">
                  <StatusBadge tone={post.published ? 'success' : 'neutral'} dot>
                    {post.published ? 'Published' : 'Draft'}
                  </StatusBadge>

                  <AdminButton
                    variant="ghost"
                    size="sm"
                    disabled={busyId === post.id}
                    onClick={() => togglePublish(post)}
                  >
                    {busyId === post.id
                      ? 'Saving...'
                      : post.published
                        ? 'Unpublish'
                        : 'Publish'}
                  </AdminButton>

                  <AdminLinkButton
                    href={`/admin/blog/${post.id}`}
                    variant="secondary"
                    size="sm"
                  >
                    Edit
                  </AdminLinkButton>

                  {post.published && (
                    <Link
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1.5 rounded-lg text-xs text-text-secondary hover:text-text hover:bg-white/[0.06] transition-colors"
                      title="Open live article"
                    >
                      View ↗
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(post)}
                    aria-label={`Delete ${post.title}`}
                    className="p-1.5 rounded-lg text-[#8E8C9E] hover:text-red-pale hover:bg-red/10 transition-colors"
                  >
                    <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </AdminCard>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete blog post?"
        description={
          deleteTarget
            ? `Permanently delete "${deleteTarget.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete post"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
