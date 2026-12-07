'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CTAButton from '@/components/shared/CTAButton'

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

export default function HomepageCTA() {
  const [hovered, setHovered] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <section className="section bg-[#1a191c] relative overflow-hidden">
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
          >
            Our commitments
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="font-heading font-bold text-white"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 0.95, letterSpacing: '-0.035em' }}
          >
            Every project.{' '}
            <span style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Every time.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="text-[#A8A6B8] text-lg mt-5 max-w-xl mx-auto"
          >
            Six non-negotiables we bring to every single brief. Tap any card to read more.
          </motion.p>
        </div>

        {/* Promise cards — interactive bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {promises.map((p, i) => {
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
                  className="absolute top-3 right-4 sm:top-4 sm:right-5 font-heading font-black select-none pointer-events-none transition-all duration-500 text-[3.5rem] sm:text-[5rem]"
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
                        className="font-heading font-bold text-white leading-tight transition-colors duration-300"
                        style={{ fontSize: '1.2rem', letterSpacing: '-0.025em' }}
                      >
                        {p.title}
                      </h3>
                      <p
                        className="text-sm mt-0.5 font-medium"
                        style={{
                          background: grad,
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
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
                        className="text-[#A8A6B8] text-sm leading-relaxed overflow-hidden"
                      >
                        {p.body}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* "Tap to read" hint */}
                  {!isExpanded && (
                    <p className="text-xs mt-3" style={{ color: p.color === 'blue' ? 'rgba(138,175,240,0.5)' : 'rgba(247,136,128,0.5)' }}>
                      Tap to read more ↓
                    </p>
                  )}
                  {isExpanded && (
                    <p className="text-xs mt-4" style={{ color: p.color === 'blue' ? 'rgba(138,175,240,0.5)' : 'rgba(247,136,128,0.5)' }}>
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
          <CTAButton href="/contact" size="lg" className="w-full sm:w-auto">Start your first project →</CTAButton>
          <CTAButton href="/work" size="lg" variant="secondary" className="w-full sm:w-auto">See our work first</CTAButton>
        </motion.div>
      </div>
    </section>
  )
}
