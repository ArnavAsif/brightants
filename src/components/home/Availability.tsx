'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import type { AllowedCmsPage } from '@/lib/admin-api'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

const badges = [
  {
    icon: '⚡',
    title: 'Instant response',
    desc: 'Reply in minutes, not days',
    color: 'blue' as const,
  },
  {
    icon: '🔒',
    title: 'NDA on request',
    desc: 'Complete confidentiality',
    color: 'red' as const,
  },
  {
    icon: '🌍',
    title: 'All time zones',
    desc: 'Remote-first, globally',
    color: 'blue' as const,
  },
  {
    icon: '🎯',
    title: '100% Expert team',
    desc: 'Expert-level talent, always',
    color: 'red' as const,
  },
]

function Label({ children }: { children: string }) {
  return (
    <p className="text-[12px] font-semibold text-[#8E8C9E] mb-1.5 ml-0.5 uppercase tracking-wider">
      {children}
    </p>
  )
}

function QuickContactForm({
  buttonLabel = 'Send message →',
  footerNote = 'Instant response · No commitment required',
  pageId = 'home',
}: {
  buttonLabel?: string
  footerNote?: string
  pageId?: AllowedCmsPage
}) {
  const [form, setForm] = useState({ name: '', email: '', website: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email) return
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.website,
          message: form.message || 'Quick enquiry via homepage form',
          service: 'General',
          budget: 'Not specified',
        }),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const inputBase: React.CSSProperties = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.09)',
    borderRadius: 10,
    padding: '0.75rem 0.95rem',
    fontSize: '16px',
    color: '#F0EFFF',
    outline: 'none',
    fontFamily: 'var(--font-roboto)',
    transition: 'border-color 0.2s',
  }

  if (status === 'sent') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-10 px-4"
      >
        <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4 text-xl text-white" style={{ background: 'linear-gradient(135deg, #1A56C8, #E8231A)' }}>
          ✓
        </div>
        <h3 className="font-heading font-bold text-white text-lg mb-1">Message sent!</h3>
        <p className="text-[#A8A6B8] text-sm">We&apos;ll respond instantly.</p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <Label>Name *</Label>
          <input type="text" value={form.name} onChange={set('name')} placeholder="Your name" required style={inputBase}
            onFocus={e => (e.target.style.borderColor = 'rgba(26,86,200,0.55)')}
            onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.09)')} />
        </div>
        <div>
          <Label>Email *</Label>
          <input type="email" value={form.email} onChange={set('email')} placeholder="you@agency.com" required style={inputBase}
            onFocus={e => (e.target.style.borderColor = 'rgba(26,86,200,0.55)')}
            onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.09)')} />
        </div>
      </div>

      <div>
        <Label>Your website</Label>
        <input type="url" value={form.website} onChange={set('website')} placeholder="https://youragency.com"
          style={{ ...inputBase, paddingLeft: '0.9rem' }}
          onFocus={e => (e.target.style.borderColor = 'rgba(26,86,200,0.55)')}
          onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.09)')} />
      </div>

      <div>
        <Label>What do you need?</Label>
        <textarea value={form.message} onChange={set('message')} placeholder="Brief us — service, timeline, anything useful…" rows={3}
          style={{ ...inputBase, resize: 'none', lineHeight: 1.6 }}
          onFocus={e => (e.target.style.borderColor = 'rgba(26,86,200,0.55)')}
          onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.09)')} />
      </div>

      {status === 'error' && <p className="text-[#F78880] text-xs text-center">Something went wrong — try again.</p>}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="relative w-full py-3.5 rounded-xl text-[16px] font-semibold text-white overflow-hidden group disabled:opacity-60"
        style={{ fontFamily: 'var(--font-figtree)' }}
      >
        <span className="absolute inset-0" style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)' }} />
        <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400" style={{ background: 'linear-gradient(90deg, #E8231A, #1A56C8)' }} />
        <span
          className="relative"
          {...cmsField(pageId, 'availability', 'form_button', 'text', 'Submit Button Label')}
        >
          {status === 'sending' ? 'Sending…' : buttonLabel}
        </span>
      </button>

      <p
        className="text-center text-[#828094] text-[14px]"
        {...cmsField(pageId, 'availability', 'form_note', 'text', 'Form Footer Note')}
      >
        {footerNote}
      </p>
    </form>
  )
}

export default function Availability({
  cms = {},
  pageId = 'home',
}: {
  cms?: Record<string, string>
  pageId?: AllowedCmsPage
}) {
  const statusLabel = cms['availability.status'] || 'Available now'
  const headingPrefix = cms['availability.heading_prefix'] || 'Ready to start'
  const headingAccent = cms['availability.heading_accent'] || 'this week.'
  const lead =
    cms['availability.lead'] ||
    "We keep capacity open for new briefs. Fill the form — you'll hear from us in minutes."
  const formHeading = cms['availability.form_heading'] || 'Tell us about your project'
  const formSubline = cms['availability.form_subline'] || 'No commitment. No sales call. Instant reply.'
  const formButton = cms['availability.form_button'] || 'Send message →'
  const formNote = cms['availability.form_note'] || 'Instant response · No commitment required'

  const resolvedBadges = badges.map((b, idx) => {
    const n = idx + 1
    return {
      ...b,
      n,
      title: cms[`availability.badge${n}_title`] || b.title,
      desc: cms[`availability.badge${n}_desc`] || b.desc,
    }
  })

  return (
    <section
      {...cmsSection(pageId, 'availability', 'Availability & Quick Contact')}
      className="section bg-[#1a191c] relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(26,86,200,0.06) 0%, rgba(232,35,26,0.04) 100%)' }} aria-hidden />
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #1A56C8, #E8231A, transparent)' }} aria-hidden />
      <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full pointer-events-none opacity-[0.07]" style={{ background: 'radial-gradient(circle, #E8231A, transparent)' }} aria-hidden />

      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* ── Left: headline + feature badges ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ background: '#1A56C8' }} />
                <span className="relative inline-flex h-3 w-3 rounded-full" style={{ background: '#1A56C8' }} />
              </span>
              <span
                className="type-label"
                style={{ color: '#8AAFF0' }}
                {...cmsField(pageId, 'availability', 'status', 'text', 'Status Label')}
              >
                {statusLabel}
              </span>
            </div>

            <h2 className="type-section-title text-white mb-4">
              <span {...cmsField(pageId, 'availability', 'heading_prefix', 'text', 'Heading — Start')}>
                {headingPrefix}
              </span>{' '}
              <span
                style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
                {...cmsField(pageId, 'availability', 'heading_accent', 'text', 'Heading — Gradient Part')}
              >
                {headingAccent}
              </span>
            </h2>
            <p
              className="text-[#A8A6B8] type-lead mb-10 max-w-md"
              {...cmsField(pageId, 'availability', 'lead', 'textarea', 'Lead Paragraph')}
            >
              {lead}
            </p>

            {/* Feature badges — 2×2 grid */}
            <div className="grid grid-cols-2 gap-3">
              {resolvedBadges.map((b, i) => {
                const isBlue = b.color === 'blue'
                const grad   = isBlue ? 'linear-gradient(135deg, #1A56C8, #4A7DE8)' : 'linear-gradient(135deg, #8B1410, #E8231A)'
                const dimBg  = isBlue ? 'rgba(26,86,200,0.07)' : 'rgba(232,35,26,0.07)'
                const border = isBlue ? 'rgba(26,86,200,0.2)'  : 'rgba(232,35,26,0.2)'
                const labelC = isBlue ? '#8AAFF0' : '#F78880'

                return (
                  <motion.div
                    key={b.n}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.6 }}
                    className="group rounded-2xl p-4 sm:p-5 border transition-all duration-300 cursor-default"
                    style={{ background: dimBg, borderColor: border }}
                    whileHover={{ scale: 1.03, y: -2 }}
                  >
                    {/* Icon circle */}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-3 transition-transform duration-300 group-hover:scale-110"
                      style={{ background: grad }}
                    >
                      {b.icon}
                    </div>
                    <p
                      className="font-heading font-bold text-white text-[16px] mb-1"
                      style={{ letterSpacing: '-0.01em' }}
                      {...(pageId === 'home' ? cmsField(pageId, 'availability', `badge${b.n}_title`, 'text', `Badge ${b.n} — Title`) : {})}
                    >
                      {b.title}
                    </p>
                    <p
                      className="text-[14px]"
                      style={{ color: labelC }}
                      {...(pageId === 'home' ? cmsField(pageId, 'availability', `badge${b.n}_desc`, 'text', `Badge ${b.n} — Subtitle`) : {})}
                    >
                      {b.desc}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* ── Right: quick contact form (narrower) ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="lg:col-span-5 lg:col-start-8"
          >
            <div className="rounded-2xl p-5 sm:p-7 border" style={{ background: '#201f23', borderColor: 'rgba(255,255,255,0.07)' }}>
              <div className="h-[2px] rounded-full mb-5" style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)' }} />
              <h3
                className="type-card-title text-white mb-1.5"
                {...cmsField(pageId, 'availability', 'form_heading', 'text', 'Form Heading')}
              >
                {formHeading}
              </h3>
              <p
                className="text-[#8E8C9E] type-body-sm mb-5"
                {...cmsField(pageId, 'availability', 'form_subline', 'text', 'Form Subtitle')}
              >
                {formSubline}
              </p>
              <QuickContactForm
                buttonLabel={formButton}
                footerNote={formNote}
                pageId={pageId}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
