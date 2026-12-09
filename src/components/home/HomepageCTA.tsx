'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CTAButton from '@/components/shared/CTAButton'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

const promises = [
  {
    id: '01',
    title: 'Expert team. Always.',
    short: 'Expert talent, always.',
    body: 'Every brief is handled by a designer or developer with 5+ years of hands-on agency experience — self-directed, delivery-focused, and quality-obsessed from day one.',
    color: 'blue' as const,
    icon: '★',
  },
  {
    id: '02',
    title: '24-hour delivery.',
    short: 'Most tasks. Next day.',
    body: 'We\'ve built our process around speed without compromise. Brief us today, receive polished, production-ready work by tomorrow morning.',
    color: 'red' as const,
    icon: '⚡',
  },
  {
    id: '03',
    title: 'Unlimited revisions.',
    short: 'Until it\'s perfect.',
    body: 'We don\'t count revision rounds. We iterate until the work is exactly right — because your client\'s satisfaction is the only milestone that counts.',
    color: 'blue' as const,
    icon: '↺',
  },
  {
    id: '04',
    title: 'White-label always.',
    short: 'Your brand, your credit.',
    body: 'We operate as a silent extension of your team. No BrightAnts branding, no watermarks, no paper trail — your clients see only your agency name.',
    color: 'red' as const,
    icon: '◎',
  },
  {
    id: '05',
    title: 'NDA on request.',
    short: 'Complete confidentiality.',
    body: 'We\'re happy to sign mutual NDAs before any work begins. Your briefs, your client names, your strategies — all treated with complete discretion.',
    color: 'blue' as const,
    icon: '🔒',
  },
  {
    id: '06',
    title: 'Cancel anytime.',
    short: 'Zero lock-in.',
    body: 'Monthly retainers have no minimum term. Scale up when you\'re busy, pause when you\'re not. You control the relationship — not a contract.',
    color: 'red' as const,
    icon: '✦',
  },
]

const blueGrad = 'linear-gradient(135deg, #1A56C8, #4A7DE8)'
const redGrad  = 'linear-gradient(135deg, #8B1410, #E8231A)'

export default function HomepageCTA({ cms = {} }: { cms?: Record<string, string> }) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)

  const eyebrow = cms['cta.eyebrow'] || 'Our commitments'
  const headingPrefix = cms['cta.heading_prefix'] || 'Every project.'
  const headingAccent = cms['cta.heading_accent'] || 'Every time.'
  const lead =
    cms['cta.lead'] ||
    'Six non-negotiables we bring to every single brief. Tap any card to read more.'
  const cta1Text = cms['cta.cta1_text'] || 'Start your first project →'
  const cta2Text = cms['cta.cta2_text'] || 'See our work first'

  const resolvedPromises = promises.map((p, idx) => {
    const n = idx + 1
    return {
      ...p,
      n,
      title: cms[`cta.p${n}_title`] || p.title,
      short: cms[`cta.p${n}_short`] || p.short,
      body: cms[`cta.p${n}_body`] || p.body,
    }
  })

  return (
    <section
      {...cmsSection('home', 'cta', 'Commitments & CTA')}
      className="section bg-[#1a191c] relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #1A56C8, #E8231A, transparent)' }} />
        <div className="absolute top-1/2 -left-20 w-80 h-80 -translate-y-1/2 rounded-full opacity-[0.08]" style={{ background: 'radial-gradient(circle, #1A56C8, transparent)' }} />
        <div className="absolute top-1/2 -right-20 w-80 h-80 -translate-y-1/2 rounded-full opacity-[0.08]" style={{ background: 'radial-gradient(circle, #E8231A, transparent)' }} />
      </div>

      <div className="container-site relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="type-label block mb-5"
            {...cmsField('home', 'cta', 'eyebrow', 'text', 'Section Eyebrow')}
          >
            {eyebrow}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="type-section-title text-white"
          >
            <span {...cmsField('home', 'cta', 'heading_prefix', 'text', 'Heading — Main')}>
              {headingPrefix}
            </span>{' '}
            <span
              style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              {...cmsField('home', 'cta', 'heading_accent', 'text', 'Heading — Gradient Part')}
            >
              {headingAccent}
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="text-[#A8A6B8] type-lead mt-5 max-w-xl mx-auto"
            {...cmsField('home', 'cta', 'lead', 'textarea', 'Lead Paragraph')}
          >
            {lead}
          </motion.p>
        </div>

        {/* Promise cards — interactive bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {resolvedPromises.map((p, i) => {
            const isHovered  = hovered  === p.id
            const isExpanded = expanded === p.id
            const grad = p.color === 'blue' ? blueGrad : redGrad
            const dimBg = p.color === 'blue' ? 'rgba(26,86,200,0.07)' : 'rgba(232,35,26,0.07)'
            const dimBorder = p.color === 'blue' ? 'rgba(26,86,200,0.25)' : 'rgba(232,35,26,0.25)'

            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.09, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHovered(p.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => setExpanded(isExpanded ? null : p.id)}
                className="relative rounded-2xl cursor-pointer overflow-hidden transition-all duration-500"
                style={{
                  background: isHovered || isExpanded ? dimBg : '#201f23',
                  border: `1px solid ${isHovered || isExpanded ? dimBorder : 'rgba(255,255,255,0.07)'}`,
                  transform: isHovered && !isExpanded ? 'translateY(-4px)' : 'none',
                  boxShadow: isHovered || isExpanded ? `0 20px 60px ${p.color === 'blue' ? 'rgba(26,86,200,0.15)' : 'rgba(232,35,26,0.12)'}` : 'none',
                }}
              >
                {/* Gradient top accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-300"
                  style={{ background: grad, opacity: isHovered || isExpanded ? 1 : 0.3 }}
                />

                {/* Large watermark number */}
                <div
                  className="absolute top-3 right-4 sm:top-4 sm:right-5 font-heading font-black select-none pointer-events-none transition-all duration-500 text-[56px] sm:text-[80px]"
                  style={{
                    lineHeight: 1,
                    letterSpacing: '-0.06em',
                    background: grad,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    opacity: isHovered || isExpanded ? 0.18 : 0.07,
                  }}
                >
                  {p.id}
                </div>

                <div className="p-5 sm:p-7">
                  {/* Icon + title */}
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-white text-lg transition-transform duration-300"
                      style={{
                        background: grad,
                        transform: isHovered ? 'scale(1.1) rotate(3deg)' : 'none',
                      }}
                    >
                      {p.icon}
                    </div>
                    <div>
                      <h3
                        className="type-card-title text-white transition-colors duration-300"
                        {...cmsField('home', 'cta', `p${p.n}_title`, 'text', `Commitment ${p.id} — Title`)}
                      >
                        {p.title}
                      </h3>
                      <p
                        className="text-[14px] sm:text-[16px] mt-0.5 font-medium"
                        style={{
                          background: grad,
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                        {...cmsField('home', 'cta', `p${p.n}_short`, 'text', `Commitment ${p.id} — Tagline`)}
                      >
                        {p.short}
                      </p>
                    </div>
                  </div>

                  {/* Expandable body */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[#A8A6B8] type-body overflow-hidden"
                      >
                        {p.body}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* "Tap to read" hint */}
                  {!isExpanded && (
                    <p className="text-[14px] mt-3" style={{ color: p.color === 'blue' ? 'rgba(138,175,240,0.65)' : 'rgba(247,136,128,0.65)' }}>
                      Tap to read more ↓
                    </p>
                  )}
                  {isExpanded && (
                    <p className="text-[14px] mt-4" style={{ color: p.color === 'blue' ? 'rgba(138,175,240,0.65)' : 'rgba(247,136,128,0.65)' }}>
                      Tap to close ↑
                    </p>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-5"
        >
          <CTAButton href="/contact" size="lg" className="w-full sm:w-auto">
            <span {...cmsField('home', 'cta', 'cta1_text', 'text', 'Primary CTA Label')}>
              {cta1Text}
            </span>
          </CTAButton>
          <CTAButton href="/work" size="lg" variant="secondary" className="w-full sm:w-auto">
            <span {...cmsField('home', 'cta', 'cta2_text', 'text', 'Secondary CTA Label')}>
              {cta2Text}
            </span>
          </CTAButton>
        </motion.div>
      </div>
    </section>
  )
}
