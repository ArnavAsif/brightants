'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  { quote: "BrightAnts has been our secret weapon for two years. Every brief lands exactly right, every time — and faster than I thought possible.", author: 'Sarah Chen', role: 'Creative Director, Momentum Agency', initials: 'SC', color: '#1A56C8', gradEnd: '#4A7DE8' },
  { quote: "I was sceptical about white-label at first. Now I couldn't run my agency without them. Expert quality, agency-beating turnaround times.", author: 'James Whitfield', role: 'Founder, Apex Digital', initials: 'JW', color: '#E8231A', gradEnd: '#F04840' },
  { quote: "We scaled from 3 to 12 concurrent client projects without hiring a single person. BrightAnts made that possible.", author: 'Priya Nair', role: 'Head of Design, Velocity Co', initials: 'PN', color: '#1A56C8', gradEnd: '#4A7DE8' },
  { quote: "The design quality is genuinely top-tier. Our clients think we have a 20-person in-house team. We have two.", author: 'Tom Eriksson', role: 'MD, Nordic Digital Studio', initials: 'TE', color: '#E8231A', gradEnd: '#F04840' },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const t = testimonials[active]

  return (
    <section className="section bg-[#201f23] relative overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-[0.06]" style={{ background: 'radial-gradient(circle, #1A56C8, transparent)' }} aria-hidden />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full pointer-events-none opacity-[0.06]" style={{ background: 'radial-gradient(circle, #E8231A, transparent)' }} aria-hidden />

      <div className="container-site">

        {/* Section header — left aligned */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 md:mb-16"
        >
          <span className="type-label block mb-4">Client feedback</span>
          <h2 className="font-heading font-bold text-white" style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)', lineHeight: 1.0, letterSpacing: '-0.03em' }}>
            What our clients{' '}
            <span style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              say.
            </span>
          </h2>
        </motion.div>

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* ── Left: large bare quote, no card container ── */}
          <div className="lg:col-span-7">
            {/* Giant decorative opening mark */}
            <div
              className="font-heading font-black leading-none select-none mb-2"
              style={{
                fontSize: 'clamp(5rem, 12vw, 9rem)',
                lineHeight: 0.8,
                background: 'linear-gradient(135deg, #1A56C8, #E8231A)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                opacity: 0.22,
              }}
              aria-hidden
            >
              &ldquo;
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Quote — large, no border, no bg */}
                <p
                  className="font-heading font-semibold text-white leading-snug"
                  style={{ fontSize: 'clamp(1.35rem, 3.2vw, 2.5rem)', letterSpacing: '-0.025em', lineHeight: 1.3 }}
                >
                  {t.quote}
                </p>

                {/* Author — bare, below quote */}
                <div className="mt-10 flex items-center gap-4">
                  <div
                    className="w-13 h-13 rounded-full flex-shrink-0 flex items-center justify-center font-heading font-bold text-white"
                    style={{
                      width: 52, height: 52,
                      background: `linear-gradient(135deg, ${t.color}, ${t.gradEnd})`,
                      fontSize: '0.9rem',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-white" style={{ fontSize: '1rem', letterSpacing: '-0.01em' }}>
                      {t.author}
                    </p>
                    <p style={{ color: '#6A6878', fontSize: '0.8125rem', marginTop: '0.2rem' }}>
                      {t.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Right: stacked persona cards ── */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {testimonials.map((item, i) => {
              const isActive = i === active
              return (
                <motion.button
                  key={i}
                  onClick={() => setActive(i)}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full text-left rounded-2xl border transition-all duration-400 overflow-hidden group relative"
                  style={{
                    background: isActive
                      ? `linear-gradient(#252329, #252329) padding-box, linear-gradient(135deg, ${item.color}, ${item.gradEnd}) border-box`
                      : '#252329',
                    border: isActive
                      ? '1px solid transparent'
                      : '1px solid rgba(255,255,255,0.07)',
                    padding: isActive ? '1.25rem 1.375rem' : '1rem 1.375rem',
                  }}
                >
                  {/* Gradient top accent — active only */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(90deg, ${item.color}, ${item.gradEnd})`,
                      opacity: isActive ? 1 : 0,
                    }}
                  />

                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div
                      className="flex-shrink-0 rounded-full flex items-center justify-center font-heading font-bold text-white transition-all duration-300"
                      style={{
                        width: isActive ? 44 : 38,
                        height: isActive ? 44 : 38,
                        background: isActive
                          ? `linear-gradient(135deg, ${item.color}, ${item.gradEnd})`
                          : 'rgba(255,255,255,0.07)',
                        fontSize: '0.8rem',
                        letterSpacing: '0.03em',
                        color: isActive ? '#fff' : '#6A6878',
                      }}
                    >
                      {item.initials}
                    </div>

                    {/* Name + role */}
                    <div className="flex-1 min-w-0">
                      <p
                        className="font-heading font-semibold leading-tight transition-colors duration-200 truncate"
                        style={{ fontSize: '0.9rem', color: isActive ? '#F0EFFF' : '#A8A6B8', letterSpacing: '-0.01em' }}
                      >
                        {item.author}
                      </p>
                      <p
                        className="text-xs mt-0.5 truncate"
                        style={{ color: isActive ? '#6A6878' : '#4A4856' }}
                      >
                        {item.role}
                      </p>
                    </div>

                    {/* Active pip */}
                    <div
                      className="flex-shrink-0 w-2 h-2 rounded-full transition-all duration-300"
                      style={{
                        background: isActive
                          ? `linear-gradient(135deg, ${item.color}, ${item.gradEnd})`
                          : 'rgba(255,255,255,0.1)',
                        transform: isActive ? 'scale(1)' : 'scale(0.6)',
                      }}
                    />
                  </div>

                  {/* Preview snippet — only on inactive cards */}
                  {!isActive && (
                    <p
                      className="text-xs leading-relaxed mt-2.5 line-clamp-2"
                      style={{ color: '#4A4856' }}
                    >
                      {item.quote}
                    </p>
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
