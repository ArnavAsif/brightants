'use client'

import { motion } from 'framer-motion'

const steps = [
  { n: '01', title: 'Brief us', body: 'Drop us a message or fill the contact form. Tell us what you need, your deadline, and any references. No lengthy discovery calls needed.' },
  { n: '02', title: 'We scope & confirm', body: 'instantly we confirm the brief, agree on timeline and pricing, and you\'re assigned a dedicated expert.' },
  { n: '03', title: 'We deliver', body: 'Your work lands in your inbox — usually instantly. Figma files, dev-ready code, or whatever format you need.' },
  { n: '04', title: 'Refine & repeat', body: 'Unlimited revisions until it\'s perfect. Then we\'re ready for your next task — many clients work with us every week.' },
]

export default function Process() {
  return (
    <section className="section bg-[#1a191c] relative overflow-hidden">
      {/* Blue glow centre */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px pointer-events-none opacity-10" style={{ background: 'linear-gradient(90deg, transparent, #1A56C8, #E8231A, transparent)' }} aria-hidden />

      <div className="container-site">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <span className="type-label mb-4 block">How it works</span>
          <h2 className="font-heading font-bold text-white" style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)', lineHeight: 1.0, letterSpacing: '-0.03em' }}>
            From brief to{' '}
            <span style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              delivered
            </span>
            {' '}in 24h.
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-8 left-8 right-8 h-px hidden lg:block" style={{ background: 'linear-gradient(90deg, #1A56C8, #4A7DE8, #E8231A)' }} aria-hidden />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative group"
              >
                {/* Step number circle */}
                <div className="relative mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center relative"
                    style={{
                      background: `linear-gradient(135deg, ${i < 2 ? '#0D2B6B, #1A56C8' : '#8B1410, #E8231A'})`,
                    }}
                  >
                    <span className="font-heading font-black text-white text-2xl">{s.n}</span>
                    {/* Glow */}
                    <div className="absolute inset-0 rounded-2xl blur-md opacity-40 -z-10" style={{ background: i < 2 ? '#1A56C8' : '#E8231A' }} />
                  </div>
                </div>

                <h3 className="font-heading font-bold text-white text-lg mb-3" style={{ letterSpacing: '-0.02em' }}>{s.title}</h3>
                <p className="text-[#A8A6B8] text-sm leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
