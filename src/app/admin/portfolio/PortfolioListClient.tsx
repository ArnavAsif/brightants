'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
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

export interface SerializedPortfolioItem {
  id: string
  slug: string
  title: string
  client: string
  category: string
  description: string
  tags: string[]
  coverImage: string | null
  featured: boolean
  order: number
  published: boolean
}

type FilterTab = 'all' | 'published' | 'draft' | 'featured'

export default function PortfolioListClient({
  initialItems,
}: {
  initialItems: SerializedPortfolioItem[]
}) {
  const router = useRouter()
  const [items, setItems] = useState<SerializedPortfolioItem[]>(initialItems)
  const [filter, setFilter] = useState<FilterTab>('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<SerializedPortfolioItem | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  const categories = useMemo(() => {
    const set = new Set(items.map((i) => i.category).filter(Boolean))
    return Array.from(set).sort()
  }, [items])

  const counts = useMemo(() => {
    const published = items.filter((i) => i.published).length
    const featured = items.filter((i) => i.featured).length
    return {
      all: items.length,
      published,
      draft: items.length - published,
      featured,
    }
  }, [items])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return items.filter((item) => {
      if (filter === 'published' && !item.published) return false
      if (filter === 'draft' && item.published) return false
      if (filter === 'featured' && !item.featured) return false
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [items, filter, categoryFilter, search])

  const patchItem = async (
    id: string,
    patch: Partial<Pick<SerializedPortfolioItem, 'published' | 'featured' | 'order'>>
  ) => {
    setBusyId(id)
    setError('')
    try {
      const res = await fetch(`/api/portfolio/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Failed to update project')
      setItems((prev) =>
        prev
          .map((item) => (item.id === id ? { ...item, ...patch } : item))
          .sort((a, b) => a.order - b.order)
      )
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update project')
    } finally {
      setBusyId(null)
    }
  }

  const moveOrder = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction
    if (targetIdx < 0 || targetIdx >= filtered.length) return
    const current = filtered[index]
    const neighbor = filtered[targetIdx]
    const nextCurrentOrder = neighbor.order === current.order ? Math.max(0, current.order + direction) : neighbor.order
    const nextNeighborOrder = neighbor.order === current.order ? current.order : current.order

    setBusyId(current.id)
    setError('')
    try {
      const [r1, r2] = await Promise.all([
        fetch(`/api/portfolio/${current.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order: nextCurrentOrder }),
        }),
        fetch(`/api/portfolio/${neighbor.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order: nextNeighborOrder }),
        }),
      ])
      if (!r1.ok || !r2.ok) throw new Error('Failed to reorder projects')
      setItems((prev) =>
        prev
          .map((it) => {
            if (it.id === current.id) return { ...it, order: nextCurrentOrder }
            if (it.id === neighbor.id) return { ...it, order: nextNeighborOrder }
            return it
          })
          .sort((a, b) => a.order - b.order)
      )
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reorder projects')
    } finally {
      setBusyId(null)
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    setError('')
    try {
      const res = await fetch(`/api/portfolio/${deleteTarget.id}`, {
        method: 'DELETE',
      })
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error(d.error || 'Failed to delete project')
      }
      setItems((prev) => prev.filter((i) => i.id !== deleteTarget.id))
      setDeleteTarget(null)
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete project')
    } finally {
      setDeleting(false)
    }
  }

  const tabs: Array<{ key: FilterTab; label: string; count: number }> = [
    { key: 'all', label: 'All projects', count: counts.all },
    { key: 'published', label: 'Published', count: counts.published },
    { key: 'featured', label: 'Featured', count: counts.featured },
    { key: 'draft', label: 'Drafts', count: counts.draft },
  ]

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Portfolio Projects"
        description={`${counts.all} projects · ${counts.published} published · ${counts.featured} featured on homepage`}
        actions={
          <AdminLinkButton href="/admin/portfolio/new" variant="primary" size="md">
            + New project
          </AdminLinkButton>
        }
      />

      {error && (
        <AlertBanner tone="error" message={error} onDismiss={() => setError('')} />
      )}

      {/* Filter bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tab) => {
            const active = filter === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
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
            placeholder="Search title, client, tag..."
            aria-label="Search portfolio projects"
            className={cn(adminInputClass, 'py-2 sm:w-64')}
          />
        </div>
      </div>

      {/* Table */}
      <AdminCard className="overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            title={items.length === 0 ? 'No portfolio projects yet' : 'No matching projects'}
            description={
              items.length === 0
                ? 'Add your first case study to showcase your work.'
                : 'Try adjusting your search or filter selection.'
            }
            action={
              items.length === 0 ? (
                <AdminLinkButton href="/admin/portfolio/new" size="sm">
                  + Add first project
                </AdminLinkButton>
              ) : (
                <AdminButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setSearch('')
                    setFilter('all')
                    setCategoryFilter('all')
                  }}
                >
                  Reset filters
                </AdminButton>
              )
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] bg-card/40">
                  <th className="text-[11px] font-semibold uppercase text-[#8E8C9E] px-5 py-3">
                    Project
                  </th>
                  <th className="text-[11px] font-semibold uppercase text-[#8E8C9E] px-4 py-3 hidden md:table-cell">
                    Client
                  </th>
                  <th className="text-[11px] font-semibold uppercase text-[#8E8C9E] px-4 py-3 hidden lg:table-cell">
                    Category
                  </th>
                  <th className="text-[11px] font-semibold uppercase text-[#8E8C9E] px-4 py-3">
                    Status
                  </th>
                  <th className="text-[11px] font-semibold uppercase text-[#8E8C9E] px-4 py-3 hidden sm:table-cell">
                    Order
                  </th>
                  <th className="text-[11px] font-semibold uppercase text-[#8E8C9E] px-5 py-3 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filtered.map((item, idx) => (
                  <tr
                    key={item.id}
                    className="hover:bg-white/[0.025] transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3 min-w-0">
                        {item.coverImage ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={item.coverImage}
                            alt=""
                            className="size-10 rounded-lg object-cover border border-white/[0.10] shrink-0"
                          />
                        ) : (
                          <div className="size-10 rounded-lg bg-card border border-white/[0.08] flex items-center justify-center text-xs font-heading font-bold text-blue-pale shrink-0">
                            {item.title.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0 max-w-[240px]">
                          <Link
                            href={`/admin/portfolio/${item.id}`}
                            className="block text-sm font-semibold text-text hover:text-blue-pale transition-colors truncate"
                          >
                            {item.title}
                          </Link>
                          <p className="text-xs text-[#8E8C9E] font-mono truncate">
                            /work/{item.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <span className="text-sm text-text-secondary">
                        {item.client}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      <span className="text-xs px-2.5 py-1 rounded-md bg-card border border-white/[0.08] text-text-secondary whitespace-nowrap">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={() =>
                            patchItem(item.id, { published: !item.published })
                          }
                          title="Toggle published status"
                          className="cursor-pointer disabled:opacity-50"
                        >
                          <StatusBadge
                            tone={item.published ? 'success' : 'neutral'}
                            dot
                          >
                            {item.published ? 'Published' : 'Draft'}
                          </StatusBadge>
                        </button>
                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={() =>
                            patchItem(item.id, { featured: !item.featured })
                          }
                          title={
                            item.featured
                              ? 'Remove from homepage featured'
                              : 'Feature on homepage'
                          }
                          className="cursor-pointer disabled:opacity-50"
                        >
                          <StatusBadge tone={item.featured ? 'warning' : 'neutral'}>
                            {item.featured ? '★ Featured' : '☆ Feature'}
                          </StatusBadge>
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 hidden sm:table-cell">
                      <div className="inline-flex items-center gap-1">
                        <span className="text-xs text-text-secondary tabular-nums mr-1">
                          #{item.order}
                        </span>
                        <button
                          type="button"
                          disabled={busyId !== null || idx === 0}
                          onClick={() => moveOrder(idx, -1)}
                          aria-label={`Move ${item.title} up`}
                          className="p-1 rounded text-[#8E8C9E] hover:text-text hover:bg-white/[0.06] disabled:opacity-30 transition-colors"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          disabled={busyId !== null || idx === filtered.length - 1}
                          onClick={() => moveOrder(idx, 1)}
                          aria-label={`Move ${item.title} down`}
                          className="p-1 rounded text-[#8E8C9E] hover:text-text hover:bg-white/[0.06] disabled:opacity-30 transition-colors"
                        >
                          ↓
                        </button>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-2 whitespace-nowrap">
                        {item.published && (
                          <Link
                            href={`/work/${item.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2 py-1.5 rounded-lg text-xs text-text-secondary hover:text-text hover:bg-white/[0.06] transition-colors whitespace-nowrap"
                          >
                            View ↗
                          </Link>
                        )}
                        <AdminLinkButton
                          href={`/admin/portfolio/${item.id}`}
                          variant="secondary"
                          size="sm"
                        >
                          Edit
                        </AdminLinkButton>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          aria-label={`Delete ${item.title}`}
                          className="p-1.5 rounded-lg text-[#8E8C9E] hover:text-red-pale hover:bg-red/10 transition-colors"
                        >
                          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminCard>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete portfolio project?"
        description={
          deleteTarget
            ? `Permanently delete "${deleteTarget.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete project"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
