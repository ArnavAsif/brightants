'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { cn, formatDate } from '@/lib/utils'
import {
  AdminButton,
  AdminCard,
  AdminPageHeader,
  AlertBanner,
  ConfirmDialog,
  StatusBadge,
  adminInputClass,
  inquiryStatusTone,
} from '@/components/admin/ui'
import type { InquiryStatus } from '@/types'
import type { SerializedInquiry } from '../InquiriesClient'

const STATUSES: InquiryStatus[] = ['new', 'read', 'replied', 'archived']

export default function InquiryDetailClient({
  initialInquiry,
}: {
  initialInquiry: SerializedInquiry
}) {
  const router = useRouter()
  const [inquiry, setInquiry] = useState<SerializedInquiry>(initialInquiry)
  const [updatingStatus, setUpdatingStatus] = useState(false)
  const [savingNotes, setSavingNotes] = useState(false)
  const [notes, setNotes] = useState(initialInquiry.notes ?? '')
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: 'success' | 'error'
    message: string
  } | null>(null)
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const updateStatus = async (status: InquiryStatus) => {
    setUpdatingStatus(true)
    setFeedback(null)
    try {
      const res = await fetch(`/api/admin/inquiries/${inquiry.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (!res.ok) throw new Error('Failed to update status')
      setInquiry((prev) => ({ ...prev, status }))
      setFeedback({ tone: 'success', message: `Status updated to "${status}".` })
      router.refresh()
    } catch {
      setFeedback({ tone: 'error', message: 'Could not update status.' })
    } finally {
      setUpdatingStatus(false)
    }
  }

  const saveNotes = async () => {
    setSavingNotes(true)
    setFeedback(null)
    try {
      const res = await fetch(`/api/admin/inquiries/${inquiry.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes }),
      })
      if (!res.ok) throw new Error('Failed to save notes')
      setFeedback({ tone: 'success', message: 'Internal notes saved.' })
    } catch {
      setFeedback({ tone: 'error', message: 'Could not save notes.' })
    } finally {
      setSavingNotes(false)
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(inquiry.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setFeedback({ tone: 'error', message: 'Clipboard copy not available.' })
    }
  }

  const deleteInquiry = async () => {
    setDeleting(true)
    try {
      const res = await fetch(`/api/admin/inquiries/${inquiry.id}`, {
        method: 'DELETE',
      })
      if (!res.ok) throw new Error('Failed to delete')
      router.push('/admin/inquiries')
      router.refresh()
    } catch {
      setFeedback({ tone: 'error', message: 'Failed to delete inquiry.' })
      setDeleting(false)
      setConfirmDeleteOpen(false)
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={inquiry.name}
        description={`${inquiry.email}${inquiry.company ? ` · ${inquiry.company}` : ''} · Received ${formatDate(inquiry.createdAt)}`}
        backHref="/admin/inquiries"
        backLabel="All Inquiries"
        actions={
          <>
            <AdminButton variant="secondary" size="sm" onClick={copyEmail}>
              {copied ? 'Copied email' : 'Copy email'}
            </AdminButton>
            <a
              href={`mailto:${inquiry.email}?subject=${encodeURIComponent('Re: Your inquiry to BrightAnts')}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-blue hover:bg-blue-mid text-white border border-blue-light/30 transition-colors"
            >
              Reply via email →
            </a>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          <AdminCard className="p-6">
            <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.08]">
              <h2 className="text-sm font-heading font-semibold text-text">
                Message
              </h2>
              <StatusBadge tone={inquiryStatusTone(inquiry.status)} dot>
                {inquiry.status}
              </StatusBadge>
            </div>
            <p className="text-sm text-text leading-relaxed whitespace-pre-wrap text-pretty">
              {inquiry.message}
            </p>
          </AdminCard>

          <AdminCard className="p-6">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="text-sm font-heading font-semibold text-text">
                Internal Notes
              </h2>
              <span className="text-xs text-[#8E8C9E]">Private to admins</span>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              placeholder="Track follow-ups, call notes, or pricing estimates..."
              className={cn(adminInputClass, 'resize-y')}
            />
            <div className="mt-3 flex justify-end">
              <AdminButton
                variant="secondary"
                size="sm"
                onClick={saveNotes}
                disabled={savingNotes}
              >
                {savingNotes ? 'Saving...' : 'Save notes'}
              </AdminButton>
            </div>
          </AdminCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <AdminCard className="p-5">
            <h2 className="text-xs font-semibold uppercase text-[#8E8C9E] mb-3">
              Inquiry Status
            </h2>
            <div className="space-y-1.5">
              {STATUSES.map((s) => {
                const active = inquiry.status === s
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => updateStatus(s)}
                    disabled={updatingStatus || active}
                    className={cn(
                      'w-full flex items-center justify-between text-left text-sm px-3 py-2 rounded-lg capitalize border transition-colors',
                      active
                        ? 'bg-blue/15 text-blue-pale border-blue-light/30 font-medium'
                        : 'text-text-secondary border-transparent hover:text-text hover:bg-white/[0.05]'
                    )}
                  >
                    <span>{s}</span>
                    {active && <span className="text-xs">Current</span>}
                  </button>
                )
              })}
            </div>
          </AdminCard>

          <AdminCard className="p-5 border-red/20">
            <h2 className="text-xs font-semibold uppercase text-red-pale mb-2">
              Danger Zone
            </h2>
            <p className="text-xs text-text-secondary mb-4 text-pretty">
              Permanently remove this inquiry and its internal notes.
            </p>
            <AdminButton
              variant="danger"
              size="sm"
              className="w-full"
              onClick={() => setConfirmDeleteOpen(true)}
            >
              Delete inquiry
            </AdminButton>
          </AdminCard>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDeleteOpen}
        title="Delete this inquiry?"
        description={`This will permanently delete the inquiry from ${inquiry.name}. This action cannot be undone.`}
        confirmLabel="Delete inquiry"
        loading={deleting}
        onConfirm={deleteInquiry}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </div>
  )
}
