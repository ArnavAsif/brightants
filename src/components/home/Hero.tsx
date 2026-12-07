'use client'

import { useRef } from 'react'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import CTAButton from '@/components/shared/CTAButton'
import {
  FigmaIcon,
  ReactIcon,
  NextjsIcon,
  TailwindIcon,
  ShopifyIcon,
  GitHubIcon,
  WebflowIcon,
  FramerIcon,
  AdobeCCIcon,
  WordPressIcon,
  TypeScriptIcon,
} from '@/components/shared/BrandIcons'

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
    pos: { top: '2%', left: '2%' },
    anim: { y: [0, -9, 0], duration: 4.2, delay: 0 },
    icon: <FigmaIcon size={22} />,
  },
  {
    name: 'React', color: '#61DAFB',
    pos: { top: '2%', right: '3%' },
    anim: { y: [0, -7, 0], duration: 3.8, delay: 0.7 },
    icon: <ReactIcon size={23} />,
  },
  {
    name: 'Next.js', color: '#ffffff',
    pos: { top: '31%', right: '0%' },
    anim: { y: [0, 8, 0], duration: 4.8, delay: 1.3 },
    icon: <NextjsIcon size={22} />,
  },
  {
    name: 'Tailwind', color: '#38BDF8',
    pos: { top: '24%', left: '0%' },
    anim: { y: [0, -8, 0], duration: 4.5, delay: 0.4 },
    icon: <TailwindIcon size={23} />,
  },
  {
    name: 'Shopify', color: '#95BF46',
    pos: { bottom: '18%', left: '4%' },
    anim: { y: [0, 9, 0], duration: 5.2, delay: 1.8 },
    icon: <ShopifyIcon size={22} />,
  },
  {
    name: 'GitHub', color: '#e6edf3',
    pos: { top: '53%', right: '2%' },
    anim: { y: [0, -6, 0], duration: 4.0, delay: 0.9 },
    icon: <GitHubIcon size={21} />,
  },
  {
    name: 'Webflow', color: '#146EF5',
    pos: { bottom: '4%', right: '3%' },
    anim: { y: [0, 7, 0], duration: 4.6, delay: 2.1 },
    icon: <WebflowIcon size={23} />,
  },
  {
    name: 'Framer', color: '#0055FF',
    pos: { top: '13%', left: '14%' },
    anim: { y: [0, -10, 0], duration: 3.6, delay: 1.5 },
    icon: <FramerIcon size={22} />,
  },
  {
    name: 'Adobe CC', color: '#EB1000',
    pos: { bottom: '3%', left: '13%' },
    anim: { y: [0, 8, 0], duration: 5.5, delay: 0.2 },
    icon: <AdobeCCIcon size={22} />,
  },
  {
    name: 'WordPress', color: '#21759B',
    pos: { top: '63%', left: '0%' },
    anim: { y: [0, -7, 0], duration: 4.3, delay: 2.8 },
    icon: <WordPressIcon size={22} />,
  },
  {
    name: 'TypeScript', color: '#3178C6',
    pos: { bottom: '27%', right: '0%' },
    anim: { y: [0, 6, 0], duration: 4.9, delay: 1.0 },
    icon: <TypeScriptIcon size={21} />,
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
          className="absolute flex items-center gap-2.5 rounded-full px-3.5 py-2 border z-20 pointer-events-none"
          style={{
            ...tool.pos,
            background: 'rgba(15,14,18,0.84)',
            borderColor: `${tool.color}48`,
            backdropFilter: 'blur(10px)',
            boxShadow: '0 6px 20px rgba(0,0,0,0.32)',
          }}
        >
          <span style={{ color: tool.color, display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            {tool.icon}
          </span>
          <span
            className="font-heading font-semibold text-white"
            style={{ fontSize: '0.82rem', letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}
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
