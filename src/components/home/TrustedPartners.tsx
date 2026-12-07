'use client'

import { motion } from 'framer-motion'

/* ── Brand icon components — monochrome paths, colored via currentColor ── */

const FigmaIcon = () => (
  <svg width="32" height="48" viewBox="0 0 32 48" fill="currentColor">
    <rect x="0"  y="0"  width="16" height="16" rx="8" />
    <rect x="16" y="0"  width="16" height="16" rx="8" opacity="0.55" />
    <rect x="0"  y="16" width="16" height="16" rx="0" opacity="0.75" />
    <circle cx="24" cy="24" r="8" />
    <rect x="0"  y="32" width="16" height="16" rx="8" opacity="0.4" />
  </svg>
)

/* Adobe Illustrator — "A" lettermark with crossbar cutout */
const IllustratorIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor">
    <rect width="36" height="36" rx="7" opacity="0.12" />
    <path d="M9 29L18 8l9 21h-3.5l-2-5h-7l-2 5zm9-14-2.5 7h5z" />
  </svg>
)

/* Adobe Photoshop — "Ps" rounded-rect lettermark */
const PhotoshopIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor">
    <rect width="36" height="36" rx="7" opacity="0.12" />
    <path d="M9 29V7h9c5 0 8.5 3.2 8.5 8.5S23 24 18 24h-5v5H9zm4-9h5c2.5 0 4.5-1.8 4.5-4.5S20.5 11 18 11h-5v9z" />
  </svg>
)

/* Adobe After Effects — timeline + keyframe diamonds */
const AfterEffectsIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor">
    <rect width="36" height="36" rx="7" opacity="0.12" />
    <path d="M6 14h24M6 22h24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.28" />
    <path d="M15 14l3.5-5 3.5 5-3.5 5z" opacity="0.9" />
    <path d="M22 22l3.5-5 3.5 5-3.5 5z" opacity="0.75" />
    <circle cx="9" cy="22" r="4" opacity="0.5" />
  </svg>
)

/* Framer — triangle mark */
const FramerIcon = () => (
  <svg width="32" height="42" viewBox="0 0 32 42" fill="currentColor">
    <path d="M0 42V22l16 20z" opacity="0.5" />
    <path d="M16 42V22l16 20z" opacity="0.8" />
    <path d="M0 22l16-22 16 22z" opacity="0.9" />
  </svg>
)

/* Sketch — faceted diamond gem */
const SketchIcon = () => (
  <svg width="40" height="36" viewBox="0 0 80 68" fill="currentColor">
    <polygon points="40,68 4,26 16,4 64,4 76,26" opacity="0.9" />
    <polygon points="4,26 16,4 40,26"           opacity="0.32" />
    <polygon points="76,26 64,4 40,26"          opacity="0.45" />
    <polygon points="16,4 64,4 40,26"           opacity="0.62" />
  </svg>
)

/* Miro — M letterform (stroke) */
const MiroIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <path
      d="M3 29V7l15 12L33 7v22"
      stroke="currentColor" strokeWidth="3.5"
      strokeLinecap="round" strokeLinejoin="round"
    />
  </svg>
)

/* Spline — S-curve (3D design tool) */
const SplineIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <path
      d="M27 11.5c0-2.8-4-4.5-9-4.5s-9 2-9 5.5c0 3.2 4 5 9 6 5 1 9 2.8 9 6.2 0 3.3-4 5.3-9.5 5.3S8.5 28 8.5 25"
      stroke="currentColor" strokeWidth="3" strokeLinecap="round"
    />
  </svg>
)

/* Lottie — concentric rings + play triangle (animation tool) */
const LottieIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="2"   opacity="0.28" />
    <circle cx="18" cy="18" r="8"  stroke="currentColor" strokeWidth="1.5" opacity="0.55" />
    <path d="M15.5 13.5l9 4.5-9 4.5z" fill="currentColor" />
  </svg>
)

/* Principle — P lettermark in circle (interaction design) */
const PrincipleIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor">
    <circle cx="18" cy="18" r="15" opacity="0.12" />
    <path d="M12 28V8h8.5c4.5 0 7.5 2.8 7.5 7s-3 7-7.5 7H16v6h-4zm4-9.5h4.5c2 0 3.5-1.3 3.5-3s-1.5-3-3.5-3H16v6z" />
  </svg>
)

/* Shopify — bag + leaf */
const ShopifyIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor">
    <path d="M29 10.5c-.1-.7-.7-1.1-1.2-1.1-.5 0-3.5-.2-3.5-.2s-2.3-2.3-2.6-2.6c-.3-.3-.8-.2-1 0l-1.4 4.4S18 11 17 11c-5.4 0-8 5.4-8 10.7 0 3.5 1.7 5.3 3.8 5.3 1.1 0 2.6-.5 3.6-1.4l.5 1.4 4.6-1.2s2.8-7.5 2.9-7.6c.1-.1 4.7-6.8 4.7-6.8.2-.3.1-.6-.1-.9z" opacity="0.9" />
    <path d="M12 16l5 10M22 7l2 18" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.4" />
  </svg>
)

/* WordPress — WP globe */
const WordPressIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor">
    <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    <path d="M4 18c0 5 2.7 9.3 6.7 11.7L5.3 15.5A13.9 13.9 0 0 0 4 18zm24.3-1.2c0-1.5-.5-2.6-1-3.5-.6-1-.2-1.5-.3-2.2a14 14 0 0 0-24.3 9.7c0 3.2 1 6.1 2.7 8.5l7.8-22.5A14 14 0 0 1 32 18c0 3.2-.9 6.2-2.4 8.8l-1.6-4.4 1.6-4.3-.3-.3zM18 4A14 14 0 1 0 32 18 14 14 0 0 0 18 4z" opacity="0.9" />
  </svg>
)

/* ── Tools data ── */
const tools = [
  /* — Design — */
  { name: 'Figma',          category: 'UI & Design',        color: '#F24E1E', icon: <FigmaIcon /> },
  { name: 'Illustrator',    category: 'Vector Design',      color: '#FF9A00', icon: <IllustratorIcon /> },
  { name: 'Photoshop',      category: 'Photo Editing',      color: '#31A8FF', icon: <PhotoshopIcon /> },
  { name: 'After Effects',  category: 'Motion Design',      color: '#9999FF', icon: <AfterEffectsIcon /> },
  { name: 'Framer',         category: 'Interactive Design', color: '#0055FF', icon: <FramerIcon /> },
  { name: 'Sketch',         category: 'UI Design',          color: '#F7B500', icon: <SketchIcon /> },
  { name: 'Miro',           category: 'Whiteboarding',      color: '#FFD02F', icon: <MiroIcon /> },
  { name: 'Spline',         category: '3D Design',          color: '#7B61FF', icon: <SplineIcon /> },
  { name: 'Lottie',         category: 'Animation',          color: '#00DDB3', icon: <LottieIcon /> },
  { name: 'Principle',      category: 'Interaction',        color: '#EE3B4E', icon: <PrincipleIcon /> },
  /* — Development — */
  { name: 'Shopify',        category: 'E-Commerce',         color: '#96BF48', icon: <ShopifyIcon /> },
  { name: 'WordPress',      category: 'CMS Platform',       color: '#21759B', icon: <WordPressIcon /> },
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-2xl border flex flex-col items-center justify-center py-10 px-6 cursor-default transition-all duration-400 overflow-hidden"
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

              {/* Icon — colored with brand color, dims at rest */}
              <div
                className="relative mb-5 transition-all duration-300 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                style={{ color: tool.color }}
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
