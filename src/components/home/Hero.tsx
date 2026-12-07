'use client'

import { useRef } from 'react'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import CTAButton from '@/components/shared/CTAButton'

function LineReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: '110%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ delay, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}

const stats = [
  { value: '24h', label: 'Delivery' },
  { value: '100%', label: 'Expert team' },
  { value: '50+', label: 'Projects' },
  { value: '98%', label: 'Retention' },
]

const marqueeItems = [
  'Web Design', 'Shopify Development', 'CRO Test Design', 'UX Research',
  'WordPress Development', 'Landing Pages', 'Design Systems', 'SaaS Product Design',
  'UI Design', 'White-label Delivery', 'Expert Retainers', 'Global Time Zones',
]
const marqueeRepeated = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems]

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y       = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  return (
    <section ref={ref} className="relative bg-[#1a191c] flex flex-col">

      {/* ── Background — own overflow-hidden so glows can bleed outside ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        {/* Dot grid */}
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        {/* Blue glow top-left */}
        <div className="absolute -top-40 -left-40 w-[900px] h-[900px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(26,86,200,0.15) 0%, transparent 60%)' }} />
        {/* Diagonal slash accents */}
        <div className="absolute top-0 right-[30%] w-[2px] h-full opacity-[0.06]" style={{ background: 'linear-gradient(to bottom, #1A56C8, #E8231A)', transform: 'skewX(-10deg)' }} />
        <div className="absolute top-0 right-[31.5%] w-px h-full opacity-[0.03]" style={{ background: 'linear-gradient(to bottom, #1A56C8, #E8231A)', transform: 'skewX(-10deg)' }} />
      </div>

      {/* Red glow bottom-right — outside overflow-hidden so it bleeds freely */}
      <div className="absolute -bottom-32 -right-32 w-[700px] h-[700px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(232,35,26,0.15) 0%, transparent 60%)' }} aria-hidden />

      {/* ── Hero content ── */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 flex-1 container-site pb-0 pt-16 md:pt-20"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center min-h-[88vh]">

          {/* Left column */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center">

            {/* Pre-label */}
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.7 }} className="flex items-center gap-3 mb-8">
              <span
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-sm font-medium border"
                style={{ borderColor: 'rgba(26,86,200,0.4)', background: 'rgba(26,86,200,0.08)', color: '#8AAFF0', fontFamily: 'var(--font-figtree)' }}
              >
                <span className="w-2 h-2 rounded-full bg-[#1A56C8]" />
                The team that you can rely on
              </span>
            </motion.div>

            {/* Headline */}
            <div className="mb-8 space-y-1">
              <LineReveal delay={0.3}>
                <h1 className="font-heading font-extrabold text-white" style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', lineHeight: 0.95, letterSpacing: '-0.035em' }}>
                  Expert work.
                </h1>
              </LineReveal>
              <LineReveal delay={0.42}>
                <h1 className="font-heading font-extrabold" style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', lineHeight: 0.95, letterSpacing: '-0.035em', background: 'linear-gradient(90deg, #1A56C8 0%, #4A7DE8 50%, #E8231A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Shipped fast.
                </h1>
              </LineReveal>
            </div>

            {/* Subline */}
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.7 }} className="text-[#A8A6B8] text-lg leading-relaxed max-w-lg mb-10">
              Expert design &amp; development overflow for agencies and product teams. Delivered in 24 hours. White-labelled. No fluff.
            </motion.p>

            {/* CTAs */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.7 }} className="flex flex-wrap gap-4 items-center">
              <CTAButton href="/contact" size="lg">Start a project →</CTAButton>
              <CTAButton href="/work" size="lg" variant="secondary">View our work</CTAButton>
            </motion.div>
          </div>

          {/* Right column — ant image + decorations */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.45, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 hidden lg:block"
          >
            <AntHeroVisual />
          </motion.div>
        </div>
      </motion.div>

      {/* ── Breathing space ── */}
      <div className="h-10 md:h-14" />

      {/* ── Stats bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="relative z-10 w-full border-y"
        style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}
      >
        <div className="container-site">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.06]">
            {stats.map((s, i) => (
              <div key={s.label} className="py-8 px-6 text-center group cursor-default">
                <div
                  className="font-heading font-black text-white mb-2 transition-transform duration-300 group-hover:scale-105"
                  style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)', lineHeight: 1, letterSpacing: '-0.04em' }}
                >
                  {s.value}
                </div>
                <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: i % 2 === 0 ? '#8AAFF0' : '#F78880', fontFamily: 'var(--font-figtree)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Breathing space ── */}
      <div className="h-10 md:h-14" style={{ background: '#1a191c' }} />

      {/* ── Single marquee ribbon ── */}
      <div className="relative overflow-hidden" style={{ background: '#201f23', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #201f23, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #201f23, transparent)' }} />
        <div className="flex whitespace-nowrap py-4 select-none" style={{ animation: 'marquee 55s linear infinite' }}>
          {marqueeRepeated.map((item, i) => (
            <span key={i} className="inline-flex items-center">
              <span className="type-label text-[#5A5868] px-6">{item}</span>
              <span className="inline-block flex-shrink-0 opacity-40" style={{ width: 2, height: 14, background: i % 2 === 0 ? 'linear-gradient(to bottom, #1A56C8, #4A7DE8)' : 'linear-gradient(to bottom, #E8231A, #F04840)', transform: 'skewX(-12deg)', borderRadius: 1 }} />
            </span>
          ))}
        </div>
      </div>

      {/* ── Breathing space ── */}
      <div className="h-1" style={{ background: '#1a191c' }} />
    </section>
  )
}

/* ── Floating tool logo pills data ── */
const floatingToolPills: Array<{
  name: string
  color: string
  pos: CSSProperties
  anim: { y: number[]; duration: number; delay: number }
  icon: React.ReactNode
}> = [
  {
    name: 'Figma', color: '#F24E1E',
    pos: { top: '5%', left: '3%' },
    anim: { y: [0, -9, 0], duration: 4.2, delay: 0 },
    icon: (
      <svg width="14" height="21" viewBox="0 0 32 48" fill="currentColor">
        <rect x="0" y="0" width="16" height="16" rx="8"/>
        <rect x="16" y="0" width="16" height="16" rx="8" opacity="0.7"/>
        <rect x="0" y="16" width="16" height="16"/>
        <circle cx="24" cy="24" r="8"/>
        <rect x="0" y="32" width="16" height="16" rx="8" opacity="0.45"/>
      </svg>
    ),
  },
  {
    name: 'React', color: '#61DAFB',
    pos: { top: '2%', right: '4%' },
    anim: { y: [0, -7, 0], duration: 3.8, delay: 0.7 },
    icon: (
      <svg width="20" height="18" viewBox="0 0 40 36" fill="none">
        <ellipse cx="20" cy="18" rx="19" ry="7" stroke="currentColor" strokeWidth="1.5"/>
        <ellipse cx="20" cy="18" rx="19" ry="7" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 20 18)"/>
        <ellipse cx="20" cy="18" rx="19" ry="7" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 20 18)"/>
        <circle cx="20" cy="18" r="3" fill="currentColor"/>
      </svg>
    ),
  },
  {
    name: 'Next.js', color: '#ffffff',
    pos: { top: '32%', right: '0%' },
    anim: { y: [0, 8, 0], duration: 4.8, delay: 1.3 },
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
        <circle cx="9" cy="9" r="9" opacity="0.15"/>
        <path d="M4.5 13V5h1.5l5 7V5H13v8h-1.5L6 6v7H4.5z"/>
      </svg>
    ),
  },
  {
    name: 'Tailwind', color: '#06B6D4',
    pos: { top: '20%', left: '0%' },
    anim: { y: [0, -8, 0], duration: 4.5, delay: 0.4 },
    icon: (
      <svg width="20" height="12" viewBox="0 0 54 33" fill="currentColor">
        <path d="M27 0C19.8 0 15.3 3.6 13.5 10.8c2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"/>
      </svg>
    ),
  },
  {
    name: 'Shopify', color: '#96BF48',
    pos: { bottom: '20%', left: '4%' },
    anim: { y: [0, 9, 0], duration: 5.2, delay: 1.8 },
    icon: (
      <svg width="16" height="18" viewBox="0 0 36 36" fill="currentColor">
        <path d="M29 10.5c-.1-.7-.7-1.1-1.2-1.1-.5 0-3.5-.2-3.5-.2s-2.3-2.3-2.6-2.6c-.3-.3-.8-.2-1 0l-1.4 4.4S18 11 17 11c-5.4 0-8 5.4-8 10.7 0 3.5 1.7 5.3 3.8 5.3 1.1 0 2.6-.5 3.6-1.4l.5 1.4 4.6-1.2s2.8-7.5 2.9-7.6c.1-.1 4.7-6.8 4.7-6.8.2-.3.1-.6-.1-.9z"/>
      </svg>
    ),
  },
  {
    name: 'GitHub', color: '#e6edf3',
    pos: { top: '54%', right: '2%' },
    anim: { y: [0, -6, 0], duration: 4.0, delay: 0.9 },
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.83-.26.83-.57v-2c-3.34.73-4.04-1.6-4.04-1.6-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.48 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.68.83.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
  },
  {
    name: 'Webflow', color: '#4353FF',
    pos: { bottom: '5%', right: '4%' },
    anim: { y: [0, 7, 0], duration: 4.6, delay: 2.1 },
    icon: (
      <svg width="22" height="15" viewBox="0 0 44 30" fill="currentColor">
        <path d="M32 0l-8 20-4-12-4 12L8 0H0l8 30 8-18 4 12 4-12 8 18 8-30z"/>
      </svg>
    ),
  },
  {
    name: 'Framer', color: '#0055FF',
    pos: { top: '12%', left: '12%' },
    anim: { y: [0, -10, 0], duration: 3.6, delay: 1.5 },
    icon: (
      <svg width="14" height="18" viewBox="0 0 32 42" fill="currentColor">
        <path d="M0 42V22l16 20z" opacity="0.55"/>
        <path d="M16 42V22l16 20z" opacity="0.85"/>
        <path d="M0 22l16-22 16 22z"/>
      </svg>
    ),
  },
  {
    name: 'Adobe CC', color: '#FF0000',
    pos: { bottom: '5%', left: '12%' },
    anim: { y: [0, 8, 0], duration: 5.5, delay: 0.2 },
    icon: (
      <svg width="18" height="16" viewBox="0 0 36 32" fill="currentColor">
        <path d="M0 0h14l22 32H22L0 0zm36 0H22L0 32h14L36 0z"/>
      </svg>
    ),
  },
  {
    name: 'WordPress', color: '#21759B',
    pos: { top: '68%', left: '0%' },
    anim: { y: [0, -7, 0], duration: 4.3, delay: 2.8 },
    icon: (
      <svg width="17" height="17" viewBox="0 0 36 36" fill="currentColor">
        <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.5"/>
        <path d="M5.3 15.5L10.7 30A14 14 0 0 0 5.3 15.5zm7.7-4.5c.9 0 1.7-.1 1.7-.1.8-.1.7-1.2-.1-1.2 0 0-2.4.2-3.9.2-1.4 0-3.8-.2-3.8-.2-.8 0-.9 1.2-.1 1.2 0 0 .7.1 1.5.1l2.2 6L8.3 24l-4.9-14.5A13 13 0 0 1 18 5a13 13 0 0 1 9.5 4.1l-.2-.1c-1.4 0-2.4 1.2-2.4 2.5 0 1.2.7 2.2 1.4 3.3.6.9 1.2 2.1 1.2 3.8 0 1.2-.4 2.6-1.2 4.4L25 27l-5.3-15.3 2.5-.7zm.5 14.5L18 31A13 13 0 0 1 8.5 27l5.5-16 5 14.5zm5.4-1L22 31a13 13 0 0 0 7.7-12l-5 9.7-.8.8z" opacity="0.9"/>
      </svg>
    ),
  },
  {
    name: 'TypeScript', color: '#3178C6',
    pos: { bottom: '30%', right: '0%' },
    anim: { y: [0, 6, 0], duration: 4.9, delay: 1.0 },
    icon: (
      <svg width="17" height="17" viewBox="0 0 17 17" fill="currentColor">
        <rect width="17" height="17" rx="2" opacity="0.2"/>
        <path d="M2.5 8.5H7V10H5.5v4H4V10H2.5V8.5zm5.5 3c.1.7.6 1.1 1.4 1.1.7 0 1.1-.4 1.1-.9 0-.6-.5-.8-1.2-1-.9-.3-1.8-.7-1.8-1.9 0-1.2 1-1.9 2.2-1.9 1.2 0 2.1.7 2.2 1.8h-1.4c-.1-.5-.4-.8-1-.8-.5 0-.8.3-.8.7 0 .5.5.7 1.2 1 1 .3 1.8.9 1.8 2 0 1.2-1 2-2.5 2-1.4 0-2.3-.8-2.4-2H8z"/>
      </svg>
    ),
  },
]

/* ── Ant Hero Visual ── */
function AntHeroVisual() {
  return (
    <div className="relative w-full flex items-center justify-center" style={{ minHeight: 600 }}>

      {/* Rotating orbit rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[540px] h-[540px] rounded-full pointer-events-none"
        style={{ border: '1px solid rgba(26,86,200,0.15)', borderStyle: 'dashed' }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ border: '1px solid rgba(232,35,26,0.12)', borderStyle: 'dashed' }}
      />

      {/* Wide soft glow — covers the full image including transparent edges */}
      <div
        className="absolute z-0 pointer-events-none"
        style={{
          width: 660,
          height: 640,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(26,86,200,0.38) 0%, rgba(232,35,26,0.18) 45%, transparent 72%)',
          filter: 'blur(52px)',
        }}
      />
      {/* Tighter core glow for depth */}
      <div
        className="absolute z-0 pointer-events-none"
        style={{
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(26,86,200,0.28) 0%, transparent 70%)',
          filter: 'blur(32px)',
        }}
      />

      {/* The ant image — floating, no drop-shadow filter */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10"
      >
        <Image
          src="https://brightants.com/assets/hero-ant-CJ4ECHM-.png"
          alt="BrightAnts mascot"
          width={560}
          height={560}
          style={{ height: 'auto' }}
          className="object-contain select-none"
          preload
        />
      </motion.div>

      {/* Floating tool logo pills — 11 tools scattered around the ant image */}
      {floatingToolPills.map((tool) => (
        <motion.div
          key={tool.name}
          animate={{ y: tool.anim.y }}
          transition={{ duration: tool.anim.duration, repeat: Infinity, ease: 'easeInOut', delay: tool.anim.delay }}
          className="absolute flex items-center gap-2 rounded-full px-3 py-1.5 border z-20 pointer-events-none"
          style={{
            ...tool.pos,
            background: 'rgba(15,14,18,0.82)',
            borderColor: `${tool.color}40`,
            backdropFilter: 'blur(10px)',
          }}
        >
          <span style={{ color: tool.color, display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            {tool.icon}
          </span>
          <span
            className="font-heading font-semibold text-white"
            style={{ fontSize: '0.68rem', letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}
          >
            {tool.name}
          </span>
        </motion.div>
      ))}

      {/* Small dot constellation */}
      {([[92,18],[95,55],[88,80],[15,45],[20,75]] as [number,number][]).map(([x,y], i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.2, 0.7, 0.2], scale: [1, 1.4, 1] }}
          transition={{ duration: 2.5 + i * 0.6, repeat: Infinity, delay: i * 0.5 }}
          className="absolute w-1.5 h-1.5 rounded-full pointer-events-none z-10"
          style={{ left: `${x}%`, top: `${y}%`, background: i % 2 === 0 ? '#1A56C8' : '#E8231A' }}
        />
      ))}

      {/* Geometric accent — top-right */}
      <motion.div
        animate={{ rotate: [0, 90, 180, 270, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-2 right-16 w-10 h-10 pointer-events-none opacity-20"
        style={{ border: '1.5px solid #1A56C8', borderRadius: '4px' }}
      />
      {/* Geometric accent — bottom-left */}
      <motion.div
        animate={{ rotate: [360, 270, 180, 90, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-6 left-12 w-7 h-7 pointer-events-none opacity-20"
        style={{ border: '1.5px solid #E8231A', borderRadius: '50%' }}
      />

    </div>
  )
}
