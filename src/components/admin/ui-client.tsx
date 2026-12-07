'use client'

import React, { useEffect, useId, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'warning'
export type ButtonSize = 'sm' | 'md'

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-blue text-white hover:bg-blue-mid border border-blue-light/30 shadow-sm',
  secondary:
    'bg-card text-text hover:bg-elevated border border-white/[0.12]',
  ghost:
    'bg-transparent text-text-secondary hover:text-text hover:bg-white/[0.06] border border-transparent',
  danger:
    'bg-red/15 text-red-pale hover:bg-red/25 border border-red/30',
  warning:
    'bg-amber-500/15 text-amber-300 hover:bg-amber-500/25 border border-amber-500/30',
}

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
  md: 'px-4 py-2 text-sm rounded-lg gap-2',
}

const clientInputClass =
  'w-full rounded-lg bg-[#18171b] border border-white/[0.10] px-3.5 py-2.5 text-sm text-text placeholder:text-[#7c7a8c] focus:outline-none focus:border-blue-light focus:ring-2 focus:ring-blue-light/20 transition-colors disabled:opacity-50'

export function AdminButton({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-light/40 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap',
        BUTTON_VARIANTS[variant],
        BUTTON_SIZES[size],
        className
      )}
      {...props}
    />
  )
}

export function AlertBanner({
  tone = 'error',
  message,
  onDismiss,
  className,
}: {
  tone?: 'error' | 'success' | 'info'
  message: string
  onDismiss?: () => void
  className?: string
}) {
  const styles = {
    error: 'bg-red/10 border-red/30 text-red-pale',
    success: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
    info: 'bg-blue-light/10 border-blue-light/30 text-blue-pale',
  }

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm',
        styles[tone],
        className
      )}
    >
      <span>{message}</span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="text-current/70 hover:text-current p-0.5 rounded"
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}

export function AdminSwitch({
  checked,
  onChange,
  label,
  description,
  disabled,
}: {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
  description?: string
  disabled?: boolean
}) {
  const id = useId()
  return (
    <div className="flex items-center justify-between gap-4">
      <label htmlFor={id} className="cursor-pointer select-none">
        <span className="block text-sm font-medium text-text">{label}</span>
        {description && (
          <span className="block text-xs text-text-secondary mt-0.5">
            {description}
          </span>
        )}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-light/40 disabled:opacity-50',
          checked
            ? 'bg-blue border-blue-light/40'
            : 'bg-[#18171b] border-white/[0.15]'
        )}
      >
        <span
          className={cn(
            'inline-block size-4 rounded-full bg-white transition-transform duration-150',
            checked ? 'translate-x-5' : 'translate-x-1'
          )}
        />
      </button>
    </div>
  )
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Delete',
  loading = false,
  onConfirm,
  onCancel,
}: {
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  loading?: boolean
  onConfirm: () => void
  onCancel: () => void
}) {
  const confirmBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    confirmBtnRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !loading) onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, loading, onCancel])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
      onClick={(e) => {
        if (e.target === e.currentTarget && !loading) onCancel()
      }}
    >
      <div className="w-full max-w-md rounded-xl bg-surface border border-white/[0.12] p-6 shadow-2xl">
        <h2
          id="confirm-dialog-title"
          className="text-base font-heading font-semibold text-text text-balance"
        >
          {title}
        </h2>
        <p
          id="confirm-dialog-desc"
          className="text-sm text-text-secondary mt-2 text-pretty"
        >
          {description}
        </p>
        <div className="mt-6 flex items-center justify-end gap-2.5">
          <AdminButton
            variant="secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </AdminButton>
          <button
            ref={confirmBtnRef}
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-red text-white hover:bg-red-mid border border-red-light/30 transition-colors focus:outline-none focus:ring-2 focus:ring-red-light/40 disabled:opacity-50"
          >
            {loading ? 'Deleting...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export function ImageUploadField({
  label = 'Cover image',
  value,
  onChange,
  hint = 'JPG, PNG, WebP, or GIF up to 5MB. Automatically optimized to WebP.',
}: {
  label?: string
  value: string
  onChange: (url: string) => void
  hint?: string
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const handleFile = async (file: File | null) => {
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (!res.ok || !data?.data?.url) {
        throw new Error(data.error || 'Upload failed')
      }
      onChange(data.data.url)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-text-secondary">{label}</label>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-xs text-red-pale hover:text-red-light transition-colors"
          >
            Remove
          </button>
        )}
      </div>

      {value ? (
        <div className="relative rounded-lg overflow-hidden border border-white/[0.10] bg-[#18171b]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Uploaded preview"
            className="w-full h-40 object-cover block"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="w-full rounded-lg border border-dashed border-white/[0.16] bg-[#18171b] hover:border-blue-light/60 hover:bg-card/50 px-4 py-6 text-center transition-colors disabled:opacity-50"
        >
          <svg
            className="size-5 mx-auto text-text-secondary mb-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="block text-xs font-medium text-text">
            {uploading ? 'Uploading & optimizing...' : 'Click to upload image'}
          </span>
          <span className="block text-[11px] text-[#8E8C9E] mt-1">{hint}</span>
        </button>
      )}

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/... or https://..."
          className={cn(clientInputClass, 'py-2 text-xs font-mono')}
        />
        <AdminButton
          variant="secondary"
          size="sm"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? '...' : 'Upload'}
        </AdminButton>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
      />

      {error && <p className="text-xs text-red-pale">{error}</p>}
    </div>
  )
}
