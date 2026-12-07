'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  AdminButton,
  AdminCard,
  AdminPageHeader,
  AlertBanner,
  StatusBadge,
  adminInputClass,
  adminLabelClass,
} from '@/components/admin/ui'

type SettingsTab = 'general' | 'seo' | 'social' | 'hero'

const TABS: Array<{ id: SettingsTab; label: string }> = [
  { id: 'general', label: 'Brand & Contact' },
  { id: 'seo', label: 'SEO Defaults' },
  { id: 'social', label: 'Social Profiles' },
  { id: 'hero', label: 'Hero Fallbacks' },
]

export default function SettingsClient({
  initialSettings,
}: {
  initialSettings: Record<string, string>
}) {
  const router = useRouter()
  const [settings, setSettings] = useState<Record<string, string>>(initialSettings)
  const [snapshot, setSnapshot] = useState<Record<string, string>>(initialSettings)
  const [activeTab, setActiveTab] = useState<SettingsTab>('general')
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: 'success' | 'error'
    message: string
  } | null>(null)

  const dirtyCount = useMemo(() => {
    const keys = Array.from(
      new Set([...Object.keys(settings), ...Object.keys(snapshot)])
    )
    let count = 0
    for (const k of keys) {
      if ((settings[k] ?? '') !== (snapshot[k] ?? '')) count++
    }
    return count
  }, [settings, snapshot])

  const update = (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
    setFeedback(null)
  }

  const save = async () => {
    setSaving(true)
    setFeedback(null)
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save settings')
      }
      setSnapshot({ ...settings })
      setFeedback({ tone: 'success', message: 'Site settings saved successfully.' })
      router.refresh()
    } catch (err) {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Failed to save settings',
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Site Settings"
        description="Configure global brand identity, contact details, SEO metadata, and social links."
        actions={
          <>
            {dirtyCount > 0 && (
              <StatusBadge tone="warning" dot>
                {dirtyCount} unsaved {dirtyCount === 1 ? 'change' : 'changes'}
              </StatusBadge>
            )}
            <AdminButton variant="primary" size="sm" onClick={save} disabled={saving}>
              {saving ? 'Saving...' : 'Save changes'}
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

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1.5">
        {TABS.map((tab) => {
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors',
                active
                  ? 'bg-blue/15 text-blue-pale border-blue-light/35'
                  : 'bg-surface text-text-secondary border-white/[0.08] hover:text-text hover:border-white/[0.16]'
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="max-w-3xl">
        {activeTab === 'general' && (
          <AdminCard className="p-6 space-y-5">
            <div className="pb-4 border-b border-white/[0.08]">
              <h2 className="text-base font-heading font-semibold text-text">
                Brand &amp; Contact Information
              </h2>
              <p className="text-xs text-text-secondary mt-1">
                Primary business details used across the site and email notifications.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="set-site-name" className={adminLabelClass}>
                  Site Name
                </label>
                <input
                  id="set-site-name"
                  type="text"
                  value={settings.site_name ?? ''}
                  onChange={(e) => update('site_name', e.target.value)}
                  placeholder="BrightAnts"
                  className={adminInputClass}
                />
              </div>
              <div>
                <label htmlFor="set-site-email" className={adminLabelClass}>
                  Contact Email
                </label>
                <input
                  id="set-site-email"
                  type="email"
                  value={settings.site_email ?? ''}
                  onChange={(e) => update('site_email', e.target.value)}
                  placeholder="hello@brightants.com"
                  className={adminInputClass}
                />
              </div>
              <div>
                <label htmlFor="set-site-phone" className={adminLabelClass}>
                  Phone Number
                </label>
                <input
                  id="set-site-phone"
                  type="text"
                  value={settings.site_phone ?? ''}
                  onChange={(e) => update('site_phone', e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className={adminInputClass}
                />
              </div>
              <div>
                <label htmlFor="set-site-address" className={adminLabelClass}>
                  Location / Address
                </label>
                <input
                  id="set-site-address"
                  type="text"
                  value={settings.site_address ?? ''}
                  onChange={(e) => update('site_address', e.target.value)}
                  placeholder="Remote-first, Worldwide"
                  className={adminInputClass}
                />
              </div>
            </div>
          </AdminCard>
        )}

        {activeTab === 'seo' && (
          <AdminCard className="p-6 space-y-5">
            <div className="pb-4 border-b border-white/[0.08]">
              <h2 className="text-base font-heading font-semibold text-text">
                SEO &amp; Search Engine Defaults
              </h2>
              <p className="text-xs text-text-secondary mt-1">
                Default title and meta description shown when pages do not specify custom metadata.
              </p>
            </div>

            {/* Live SERP Preview */}
            <div className="rounded-lg bg-[#18171b] border border-white/[0.08] p-4 space-y-1">
              <p className="text-[11px] text-emerald-400">https://brightants.com</p>
              <p className="text-sm font-medium text-blue-pale">
                {settings.seo_title || 'BrightAnts — Design & Development Support for Agencies'}
              </p>
              <p className="text-xs text-text-secondary line-clamp-2">
                {settings.seo_description ||
                  'Add a default meta description to preview how your site appears in search results.'}
              </p>
            </div>

            <div>
              <label htmlFor="set-seo-title" className={adminLabelClass}>
                Default SEO Title
              </label>
              <input
                id="set-seo-title"
                type="text"
                value={settings.seo_title ?? ''}
                onChange={(e) => update('seo_title', e.target.value)}
                className={adminInputClass}
              />
            </div>

            <div>
              <label htmlFor="set-seo-desc" className={adminLabelClass}>
                Default SEO Description
              </label>
              <textarea
                id="set-seo-desc"
                rows={3}
                value={settings.seo_description ?? ''}
                onChange={(e) => update('seo_description', e.target.value)}
                className={cn(adminInputClass, 'resize-y')}
              />
            </div>
          </AdminCard>
        )}

        {activeTab === 'social' && (
          <AdminCard className="p-6 space-y-5">
            <div className="pb-4 border-b border-white/[0.08]">
              <h2 className="text-base font-heading font-semibold text-text">
                Social Profiles
              </h2>
              <p className="text-xs text-text-secondary mt-1">
                Official social handles and profile URLs for metadata and footers.
              </p>
            </div>

            <div>
              <label htmlFor="set-twitter" className={adminLabelClass}>
                X / Twitter Handle
              </label>
              <input
                id="set-twitter"
                type="text"
                value={settings.twitter_handle ?? ''}
                onChange={(e) => update('twitter_handle', e.target.value)}
                placeholder="@brightants"
                className={adminInputClass}
              />
            </div>

            <div>
              <label htmlFor="set-linkedin" className={adminLabelClass}>
                LinkedIn Company URL
              </label>
              <input
                id="set-linkedin"
                type="url"
                value={settings.linkedin_url ?? ''}
                onChange={(e) => update('linkedin_url', e.target.value)}
                placeholder="https://linkedin.com/company/brightants"
                className={adminInputClass}
              />
            </div>
          </AdminCard>
        )}

        {activeTab === 'hero' && (
          <AdminCard className="p-6 space-y-5">
            <div className="pb-4 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-heading font-semibold text-text">
                  Homepage Hero Fallbacks
                </h2>
                <p className="text-xs text-text-secondary mt-1">
                  Global fallback copy. For all homepage sections, use the dedicated Homepage editor.
                </p>
              </div>
              <Link
                href="/admin/pages/home"
                className="text-xs font-medium text-blue-pale hover:text-text whitespace-nowrap"
              >
                Open Homepage Editor →
              </Link>
            </div>

            <div>
              <label htmlFor="set-hero-headline" className={adminLabelClass}>
                Hero Headline
              </label>
              <p className="text-[11px] text-[#8E8C9E] mb-1.5">
                Use a new line for line breaks.
              </p>
              <textarea
                id="set-hero-headline"
                rows={3}
                value={settings.hero_headline ?? ''}
                onChange={(e) => update('hero_headline', e.target.value)}
                className={cn(adminInputClass, 'resize-y')}
              />
            </div>

            <div>
              <label htmlFor="set-hero-subline" className={adminLabelClass}>
                Hero Subline
              </label>
              <textarea
                id="set-hero-subline"
                rows={3}
                value={settings.hero_subline ?? ''}
                onChange={(e) => update('hero_subline', e.target.value)}
                className={cn(adminInputClass, 'resize-y')}
              />
            </div>
          </AdminCard>
        )}
      </div>
    </div>
  )
}
