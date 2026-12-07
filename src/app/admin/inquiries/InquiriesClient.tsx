'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { cn, formatDateShort } from '@/lib/utils'
import {
  AdminButton,
  AdminCard,
  AdminPageHeader,
  AlertBanner,
  ConfirmDialog,
  EmptyState,
  adminInputClass,
} from '@/components/admin/ui'
import type { InquiryStatus } from '@/types'

export interface SerializedInquiry {
  id: string
  name: string
  email: string
  company: string | null
  message: string
  status: InquiryStatus
  notes: string | null
  createdAt: string
  updatedAt: string
}

const STATUS_TABS: Array<{ key: 'all' | InquiryStatus; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'read', label: 'Read' },
  { key: 'replied', label: 'Replied' },
  { key: 'archived', label: 'Archived' },
]

export default function InquiriesClient({
  initialInquiries,
}: {
  initialInquiries: SerializedInquiry[]
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialTab = searchParams.get('status')
  const validInitialTab: 'all' | InquiryStatus =
    initialTab === 'new' ||
    initialTab === 'read' ||
    initialTab === 'replied' ||
    initialTab === 'archived'
      ? initialTab
      : 'all'

  const [inquiries, setInquiries] = useState<SerializedInquiry[]>(initialInquiries)
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>(validInitialTab)
  const [search, setSearch] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<SerializedInquiry | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  const counts = useMemo(() => {
    const c = { all: inquiries.length, new: 0, read: 0, replied: 0, archived: 0 }
    for (const i of inquiries) c[i.status]++
    return c
  }, [inquiries])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return inquiries.filter((inq) => {
      if (statusFilter !== 'all' && inq.status !== statusFilter) return false
      if (!q) return true
      return (
        inq.name.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        (inq.company ?? '').toLowerCase().includes(q) ||
        inq.message.toLowerCase().includes(q)
      )
    })
  }, [inquiries, statusFilter, search])

  const updateStatus = async (id: string, status: InquiryStatus) => {
    setBusyId(id)
    setError('')
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error(d.error || 'Failed to update status')
      }
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      )
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status')
    } finally {
      setBusyId(null)
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    setError('')
    try {
      const res = await fetch(`/api/admin/inquiries/${deleteTarget.id}`, {
        method: 'DELETE',
      })
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error(d.error || 'Failed to delete inquiry')
      }
      setInquiries((prev) => prev.filter((item) => item.id !== deleteTarget.id))
      setDeleteTarget(null)
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete inquiry')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Inquiries"
        description={`${counts.all} total · ${counts.new} unread · ${counts.replied} replied`}
      />

      {error && (
        <AlertBanner tone="error" message={error} onDismiss={() => setError('')} />
      )}

      {/* Filter bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_TABS.map((tab) => {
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
                <span className="tabular-nums opacity-75">{counts[tab.key]}</span>
              </button>
            )
          })}
        </div>

        <div className="w-full md:w-72">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, company..."
            aria-label="Search inquiries"
            className={cn(adminInputClass, 'py-2')}
          />
        </div>
      </div>

      {/* Inquiries List */}
      <AdminCard className="overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            title={search || statusFilter !== 'all' ? 'No matching inquiries' : 'No inquiries yet'}
            description={
              search || statusFilter !== 'all'
                ? 'Try clearing your search query or switching to a different status tab.'
                : 'New contact form submissions will show up here.'
            }
            action={
              (search || statusFilter !== 'all') && (
                <AdminButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setSearch('')
                    setStatusFilter('all')
                  }}
                >
                  Reset filters
                </AdminButton>
              )
            }
          />
        ) : (
          <div className="divide-y divide-white/[0.06]">
            {filtered.map((inq) => (
              <div
                key={inq.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 hover:bg-white/[0.025] transition-colors"
              >
                <Link
                  href={`/admin/inquiries/${inq.id}`}
                  className="flex items-start gap-3 min-w-0 flex-1 group"
                >
                  <span
                    className={cn(
                      'size-2 rounded-full mt-2 shrink-0',
                      inq.status === 'new' ? 'bg-blue-light' : 'bg-white/[0.15]'
                    )}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-sm font-semibold text-text group-hover:text-blue-pale transition-colors truncate">
                        {inq.name}
                      </span>
                      {inq.company && (
                        <span className="text-xs text-[#8E8C9E] truncate">
                          · {inq.company}
                        </span>
                      )}
                      <span className="text-xs text-[#8E8C9E] tabular-nums">
                        · {formatDateShort(inq.createdAt)}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary truncate mt-0.5">
                      {inq.email}
                    </p>
                    <p className="text-xs text-[#A8A6B8] line-clamp-1 mt-1.5">
                      {inq.message}
                    </p>
                  </div>
                </Link>

                <div className="flex items-center gap-2.5 sm:shrink-0 pl-5 sm:pl-0">
                  <select
                    aria-label={`Change status for ${inq.name}`}
                    value={inq.status}
                    disabled={busyId === inq.id}
                    onChange={(e) =>
                      updateStatus(inq.id, e.target.value as InquiryStatus)
                    }
                    className={cn(
                      'rounded-lg border px-2.5 py-1.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-light/40 disabled:opacity-50',
                      inq.status === 'new' && 'bg-blue-light/15 text-blue-pale border-blue-light/30',
                      inq.status === 'read' && 'bg-amber-500/15 text-amber-300 border-amber-500/25',
                      inq.status === 'replied' && 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25',
                      inq.status === 'archived' && 'bg-card text-text-secondary border-white/[0.10]'
                    )}
                  >
                    <option value="new" className="bg-surface text-text">New</option>
                    <option value="read" className="bg-surface text-text">Read</option>
                    <option value="replied" className="bg-surface text-text">Replied</option>
                    <option value="archived" className="bg-surface text-text">Archived</option>
                  </select>

                  <Link
                    href={`/admin/inquiries/${inq.id}`}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-text bg-card border border-white/[0.10] hover:border-white/[0.20] transition-colors"
                  >
                    Open
                  </Link>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(inq)}
                    aria-label={`Delete inquiry from ${inq.name}`}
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
        title="Delete inquiry?"
        description={
          deleteTarget
            ? `Permanently delete the inquiry from ${deleteTarget.name} (${deleteTarget.email})? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete inquiry"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
