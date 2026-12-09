'use client'

import { motion } from 'framer-motion'
import CTAButton from '@/components/shared/CTAButton'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

const defaultServices = [
  { num: '01', title: 'Web & UI Design', desc: 'Pixel-perfect interfaces for websites, landing pages, and SaaS products. Figma-first, dev-ready.', tags: ['Figma', 'Landing pages', 'SaaS UI'], color: 'blue' },
  { num: '02', title: 'Shopify Development', desc: 'Custom Shopify themes, headless builds, and conversion-optimised storefronts that perform.', tags: ['Custom themes', 'Headless', 'Liquid'], color: 'red' },
  { num: '03', title: 'CRO Test Design', desc: 'A/B test variations, experiment UI, and hypothesis-driven design to lift your conversion rates.', tags: ['A/B testing', 'Experiment UI', 'Analytics'], color: 'blue' },
  { num: '04', title: 'WordPress Development', desc: 'Bespoke WordPress builds, Elementor/block-editor work, and plugin integrations.', tags: ['Custom builds', 'Gutenberg', 'WooCommerce'], color: 'red' },
  { num: '05', title: 'Design Systems', desc: 'Scalable component libraries and design tokens your whole team can build from.', tags: ['Component libraries', 'Tokens', 'Storybook'], color: 'blue' },
  { num: '06', title: 'Ongoing Retainers', desc: 'A dedicated expert team on tap — monthly hours, no hiring, no training, just output.', tags: ['Monthly hours', 'White-label', 'Expert only'], color: 'red' },
]

export default function Services({ cms = {} }: { cms?: Record<string, string> }) {
  const eyebrow = cms['services.eyebrow'] || 'What we do'
  const headingPrefix = cms['services.heading_prefix'] || 'Every service your agency needs.'
  const headingAccent = cms['services.heading_accent'] || 'Delivered.'
  const description =
    cms['services.description'] ||
    'Expert-level execution across every discipline — consistent quality, fast delivery, and results your clients will love.'
  const ctaText = cms['services.cta_text'] || 'See all services →'

  const services = defaultServices.map((s, idx) => {
    const n = idx + 1
    return {
      ...s,
      titleKey: `s${n}_title`,
      descKey: `s${n}_desc`,
      title: cms[`services.s${n}_title`] || s.title,
      desc: cms[`services.s${n}_desc`] || s.desc,
    }
  })

  return (
    <section
      {...cmsSection('home', 'services', 'Services Overview')}
      className="section bg-[#1a191c] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-5" style={{ background: 'radial-gradient(circle, #1A56C8, transparent)' }} aria-hidden />
      <div className="container-site">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10 md:mb-16">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="md:col-span-7">
            <span
              className="type-label mb-4 block"
              {...cmsField('home', 'services', 'eyebrow', 'text', 'Section Eyebrow')}
            >
              {eyebrow}
            </span>
            <h2 className="type-section-title text-white">
              <span {...cmsField('home', 'services', 'heading_prefix', 'text', 'Heading — Main Text')}>
                {headingPrefix}
              </span>{' '}
              <span
                style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
                {...cmsField('home', 'services', 'heading_accent', 'text', 'Heading — Gradient Word')}
              >
                {headingAccent}
              </span>
            </h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1, duration: 0.7 }} className="md:col-span-4 md:col-start-9 flex items-end">
            <p
              className="text-[#A8A6B8] type-body"
              {...cmsField('home', 'services', 'description', 'textarea', 'Intro Description')}
            >
              {description}
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] rounded-2xl overflow-hidden border border-white/[0.06]">
          {services.map((s, i) => (
            <motion.div key={s.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * 0.07, duration: 0.6 }} className="relative group bg-[#1a191c] p-6 sm:p-8 hover:bg-[#201f23] transition-colors duration-300">
              <div className="absolute left-0 top-0 bottom-0 w-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: s.color === 'blue' ? 'linear-gradient(to bottom, #1A56C8, #4A7DE8)' : 'linear-gradient(to bottom, #E8231A, #F04840)' }} />
              <div className="text-[14px] font-bold mb-4 font-heading tracking-widest" style={{ background: s.color === 'blue' ? 'linear-gradient(135deg, #1A56C8, #4A7DE8)' : 'linear-gradient(135deg, #E8231A, #F04840)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{s.num}</div>
              <h3
                className="type-card-title text-white mb-3"
                {...cmsField('home', 'services', s.titleKey, 'text', `Service ${s.num} — Title`)}
              >
                {s.title}
              </h3>
              <p
                className="text-[#A8A6B8] type-body mb-6"
                {...cmsField('home', 'services', s.descKey, 'textarea', `Service ${s.num} — Description`)}
              >
                {s.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map(tag => (
                  <span key={tag} className="text-[12px] sm:text-[14px] px-2.5 py-1 rounded-md" style={{ background: s.color === 'blue' ? 'rgba(26,86,200,0.1)' : 'rgba(232,35,26,0.1)', color: s.color === 'blue' ? '#8AAFF0' : '#F78880', border: `1px solid ${s.color === 'blue' ? 'rgba(26,86,200,0.2)' : 'rgba(232,35,26,0.2)'}` }}>{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="mt-10 flex justify-center">
          <CTAButton href="/services" variant="secondary" size="md">
            <span {...cmsField('home', 'services', 'cta_text', 'text', 'Bottom Button Label')}>
              {ctaText}
            </span>
          </CTAButton>
        </motion.div>
      </div>
    </section>
  )
}
