import React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { ButtonSize, ButtonVariant } from './ui-client'

export {
  AdminButton,
  AlertBanner,
  AdminSwitch,
  ConfirmDialog,
  ImageUploadField,
} from './ui-client'

/* ─── Shared class helpers ────────────────────────────────── */

export const adminInputClass =
  'w-full rounded-lg bg-[#18171b] border border-white/[0.10] px-3.5 py-2.5 text-sm text-text placeholder:text-[#7c7a8c] focus:outline-none focus:border-blue-light focus:ring-2 focus:ring-blue-light/20 transition-colors disabled:opacity-50'

export const adminLabelClass =
  'block text-xs font-medium text-text-secondary mb-1.5'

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

/* ─── Page Header ─────────────────────────────────────────── */

export function AdminPageHeader({
  title,
  description,
  backHref,
  backLabel,
  actions,
}: {
  title: string
  description?: string
  backHref?: string
  backLabel?: string
  actions?: React.ReactNode
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
      <div className="min-w-0">
        {backHref && (
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text mb-2 transition-colors"
          >
            <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {backLabel || 'Back'}
          </Link>
        )}
        <h1 className="text-2xl font-heading font-bold text-text text-balance">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-text-secondary mt-1 text-pretty">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {actions}
        </div>
      )}
    </div>
  )
}

/* ─── Card ────────────────────────────────────────────────── */

export function AdminCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'bg-surface rounded-xl border border-white/[0.08]',
        className
      )}
    >
      {children}
    </div>
  )
}

/* ─── Link Button ─────────────────────────────────────────── */

export function AdminLinkButton({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  target,
}: {
  href: string
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: React.ReactNode
  target?: string
}) {
  return (
    <Link
      href={href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-light/40 whitespace-nowrap',
        BUTTON_VARIANTS[variant],
        BUTTON_SIZES[size],
        className
      )}
    >
      {children}
    </Link>
  )
}

/* ─── Status Badge ────────────────────────────────────────── */

export type BadgeTone = 'success' | 'info' | 'warning' | 'danger' | 'neutral'

const BADGE_TONES: Record<BadgeTone, string> = {
  success: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25',
  info: 'bg-blue-light/15 text-blue-pale border-blue-light/30',
  warning: 'bg-amber-500/15 text-amber-300 border-amber-500/25',
  danger: 'bg-red/15 text-red-pale border-red/30',
  neutral: 'bg-white/[0.06] text-text-secondary border-white/[0.10]',
}

const BADGE_DOTS: Record<BadgeTone, string> = {
  success: 'bg-emerald-400',
  info: 'bg-blue-light',
  warning: 'bg-amber-400',
  danger: 'bg-red-light',
  neutral: 'bg-text-muted',
}

export function StatusBadge({
  tone = 'neutral',
  dot = false,
  children,
  className,
}: {
  tone?: BadgeTone
  dot?: boolean
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full border capitalize whitespace-nowrap',
        BADGE_TONES[tone],
        className
      )}
    >
      {dot && <span className={cn('size-1.5 rounded-full shrink-0', BADGE_DOTS[tone])} />}
      {children}
    </span>
  )
}

export function inquiryStatusTone(status: string): BadgeTone {
  switch (status) {
    case 'new':
      return 'info'
    case 'read':
      return 'warning'
    case 'replied':
      return 'success'
    default:
      return 'neutral'
  }
}

/* ─── Empty State ─────────────────────────────────────────── */

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: React.ReactNode
}) {
  return (
    <div className="px-6 py-14 text-center">
      <div className="size-10 mx-auto mb-3 rounded-lg bg-card border border-white/[0.08] flex items-center justify-center text-text-secondary">
        <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      </div>
      <p className="text-sm font-semibold text-text">{title}</p>
      <p className="text-xs text-text-secondary mt-1 max-w-sm mx-auto text-pretty">
        {description}
      </p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  )
}
