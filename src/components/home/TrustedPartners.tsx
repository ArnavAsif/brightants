'use client'

import { motion } from 'framer-motion'
import {
  FigmaIcon,
  IllustratorIcon,
  PhotoshopIcon,
  AfterEffectsIcon,
  FramerIcon,
  SketchIcon,
  MiroIcon,
  SplineIcon,
  LottieIcon,
  PrincipleIcon,
  ShopifyIcon,
  WordPressIcon,
} from '@/components/shared/BrandIcons'

/* ── Tools data ── */
const tools = [
  /* — Design — */
  { name: 'Figma',          category: 'UI & Design',        color: '#F24E1E', icon: <FigmaIcon size={38} /> },
  { name: 'Illustrator',    category: 'Vector Design',      color: '#FF9A00', icon: <IllustratorIcon size={38} /> },
  { name: 'Photoshop',      category: 'Photo Editing',      color: '#31A8FF', icon: <PhotoshopIcon size={38} /> },
  { name: 'After Effects',  category: 'Motion Design',      color: '#9999FF', icon: <AfterEffectsIcon size={38} /> },
  { name: 'Framer',         category: 'Interactive Design', color: '#0055FF', icon: <FramerIcon size={38} /> },
  { name: 'Sketch',         category: 'UI Design',          color: '#F7B500', icon: <SketchIcon size={40} /> },
  { name: 'Miro',           category: 'Whiteboarding',      color: '#FFD02F', icon: <MiroIcon size={38} /> },
  { name: 'Spline',         category: '3D Design',          color: '#7B61FF', icon: <SplineIcon size={38} /> },
  { name: 'Lottie',         category: 'Animation',          color: '#00DDB3', icon: <LottieIcon size={38} /> },
  { name: 'Principle',      category: 'Interaction',        color: '#A855F7', icon: <PrincipleIcon size={38} /> },
  /* — Development — */
  { name: 'Shopify',        category: 'E-Commerce',         color: '#95BF46', icon: <ShopifyIcon size={38} /> },
  { name: 'WordPress',      category: 'CMS Platform',       color: '#21759B', icon: <WordPressIcon size={38} /> },
]

export default function TrustedPartners() {
  return (
    <section className="section bg-[#1a191c] relative overflow-hidden">
      {/* Subtle top border */}
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)' }} aria-hidden />

      <div className="container-site">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="type-label block mb-4">Our trusted partners</span>
          <h2
            className="font-heading font-bold text-white"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 3.5rem)', lineHeight: 1.0, letterSpacing: '-0.03em' }}
          >
            The tools we{' '}
            <span style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              master.
            </span>
          </h2>
          <p className="text-[#A8A6B8] text-base mt-4 max-w-lg mx-auto leading-relaxed">
            From pixel-perfect design to production-ready code — we work fluently across the tools your team already uses.
          </p>
        </motion.div>

        {/* 3 rows × 4 columns grid (12 tools) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-2xl border flex flex-col items-center justify-center py-7 px-4 sm:py-10 sm:px-6 cursor-default transition-all duration-400 overflow-hidden"
              style={{
                background: '#201f23',
                borderColor: 'rgba(255,255,255,0.07)',
              }}
            >
              {/* Hover bg tint — brand color radial */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 55%, ${tool.color}1C 0%, transparent 68%)` }}
              />

              {/* Top accent line on hover */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${tool.color}, transparent)` }}
              />

              {/* Official brand icon */}
              <div
                className="relative mb-5 h-11 w-11 flex items-center justify-center transition-all duration-300 group-hover:scale-110 opacity-90 group-hover:opacity-100"
              >
                {tool.icon}
              </div>

              {/* Name */}
              <p
                className="font-heading font-bold text-white text-center leading-tight mb-1"
                style={{ fontSize: '0.95rem', letterSpacing: '-0.01em' }}
              >
                {tool.name}
              </p>

              {/* Category */}
              <p
                className="text-center text-xs"
                style={{ color: '#5A5868', fontFamily: 'var(--font-figtree)', letterSpacing: '0.03em' }}
              >
                {tool.category}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
