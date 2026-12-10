'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import CTAButton from '@/components/shared/CTAButton'
import { cmsField, cmsSection } from '@/lib/cms-attrs'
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

const DEFAULT_MASCOT = 'https://brightants.com/assets/hero-ant-CJ4ECHM-.png'

export default function Hero({ cms = {} }: { cms?: Record<string, string> }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y       = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  const opacity = useTransform(scrollYProgress, [0.4, 0.98], [1, 0])

  const pillText = cms['hero.pill'] || 'The team that you can rely on'
  const line1 = cms['hero.headline_line1'] || 'Expert work.'
  const line2 = cms['hero.headline_line2'] || 'Shipped fast.'
  const subline =
    cms['hero.subline'] ||
    'Expert design & development overflow for agencies and product teams. Delivered in 24 hours. White-labelled. No fluff.'
  const cta1Text = cms['hero.cta1_text'] || 'Start a project →'
  const cta2Text = cms['hero.cta2_text'] || 'View our work'
  const mascotImage = cms['hero.mascot_image'] || DEFAULT_MASCOT

  const resolvedStats = stats.map((s, idx) => {
    const n = idx + 1
    return {
      valueKey: `stat${n}_value`,
      labelKey: `stat${n}_label`,
      value: cms[`hero.stat${n}_value`] || s.value,
      label: cms[`hero.stat${n}_label`] || s.label,
    }
  })

  return (
    <section
      ref={ref}
      {...cmsSection('home', 'hero', 'Hero Banner')}
      className="relative bg-[#1a191c] flex flex-col overflow-x-clip"
    >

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
        className="relative z-10 flex-1 container-site pb-0 pt-24 sm:pt-28 lg:pt-20"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-6 items-center lg:min-h-[88vh]">

          {/* Left column */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center">

            {/* Pre-label */}
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.7 }} className="flex items-center gap-3 mb-6 sm:mb-8">
              <span
                className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[12px] sm:text-[14px] font-medium border"
                style={{ borderColor: 'rgba(26,86,200,0.4)', background: 'rgba(26,86,200,0.08)', color: '#8AAFF0', fontFamily: 'var(--font-figtree)' }}
              >
                <span className="w-2 h-2 rounded-full bg-[#1A56C8]" />
                <span {...cmsField('home', 'hero', 'pill', 'text', 'Top Badge Text')}>
                  {pillText}
                </span>
              </span>
            </motion.div>

            {/* Headline */}
            <div className="mb-6 sm:mb-8 space-y-1">
              <LineReveal delay={0.3}>
                <h1
                  className="type-hero text-white"
                  {...cmsField('home', 'hero', 'headline_line1', 'text', 'Headline — Line 1')}
                >
                  {line1}
                </h1>
              </LineReveal>
              <LineReveal delay={0.42}>
                <h1
                  className="type-hero"
                  style={{ background: 'linear-gradient(90deg, #1A56C8 0%, #4A7DE8 50%, #E8231A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
                  {...cmsField('home', 'hero', 'headline_line2', 'text', 'Headline — Line 2')}
                >
                  {line2}
                </h1>
              </LineReveal>
            </div>

            {/* Subline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.7 }}
              className="text-[#A8A6B8] type-lead max-w-lg mb-8 sm:mb-10"
              {...cmsField('home', 'hero', 'subline', 'textarea', 'Subline Paragraph')}
            >
              {subline}
            </motion.p>

            {/* CTAs */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.7 }} className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 sm:items-center">
              <CTAButton href="/contact" size="lg" className="w-full sm:w-auto">
                <span {...cmsField('home', 'hero', 'cta1_text', 'text', 'Primary CTA Label')}>
                  {cta1Text}
                </span>
              </CTAButton>
              <CTAButton href="/work" size="lg" variant="secondary" className="w-full sm:w-auto">
                <span {...cmsField('home', 'hero', 'cta2_text', 'text', 'Secondary CTA Label')}>
                  {cta2Text}
                </span>
              </CTAButton>
            </motion.div>
          </div>

          {/* Right column — ant image + decorations (visible on all screen sizes) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.45, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 mt-2 lg:mt-0"
          >
            <AntHeroVisual mascotImage={mascotImage} />
          </motion.div>
        </div>
      </motion.div>

      {/* ── Breathing space ── */}
      <div className="h-12 md:h-14" />

      {/* ── Stats bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="relative z-10 w-full border-y"
        style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}
      >
        <div className="container-site">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {resolvedStats.map((s, i) => (
              <div
                key={s.valueKey}
                className={`py-6 px-3 sm:py-8 sm:px-6 text-center group cursor-default border-white/[0.06] ${
                  i % 2 === 0 ? 'border-r' : 'md:border-r'
                } ${i < 2 ? 'border-b md:border-b-0' : ''} ${
                  i === resolvedStats.length - 1 ? 'md:border-r-0' : ''
                }`}
              >
                <div
                  className="font-heading font-black text-white mb-2 transition-transform duration-300 group-hover:scale-105 text-[36px] md:text-[48px] lg:text-[60px]"
                  style={{ lineHeight: 1, letterSpacing: '-0.04em' }}
                  {...cmsField('home', 'hero', s.valueKey, 'text', `Stat ${i + 1} — Value`)}
                >
                  {s.value}
                </div>
                <div
                  className="text-[12px] sm:text-[14px] font-semibold uppercase tracking-widest"
                  style={{ color: i % 2 === 0 ? '#8AAFF0' : '#F78880', fontFamily: 'var(--font-figtree)' }}
                  {...cmsField('home', 'hero', s.labelKey, 'text', `Stat ${i + 1} — Label`)}
                >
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
      <div className="relative overflow-hidden select-none" style={{ background: '#201f23', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #201f23, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #201f23, transparent)' }} />
        <div className="marquee-wrapper py-4">
          {[0, 1, 2].map((copyIdx) => (
            <div key={copyIdx} className="marquee-track" aria-hidden={copyIdx > 0}>
              {marqueeItems.map((item, i) => (
                <span key={`${copyIdx}-${i}`} className="inline-flex items-center">
                  <span className="type-label text-[#5A5868] px-6">{item}</span>
                  <span className="inline-block flex-shrink-0 opacity-40" style={{ width: 2, height: 14, background: i % 2 === 0 ? 'linear-gradient(to bottom, #1A56C8, #4A7DE8)' : 'linear-gradient(to bottom, #E8231A, #F04840)', transform: 'skewX(-12deg)', borderRadius: 1 }} />
                </span>
              ))}
            </div>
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
  posClass: string
  anim: { y: number[]; duration: number; delay: number }
  icon: React.ReactNode
}> = [
  {
    name: 'Figma', color: '#F24E1E',
    posClass: 'top-[0%] left-[0%] sm:top-[2%] sm:left-[4%] lg:top-[2%] lg:left-[2%]',
    anim: { y: [0, -9, 0], duration: 4.2, delay: 0 },
    icon: <FigmaIcon size={22} />,
  },
  {
    name: 'React', color: '#61DAFB',
    posClass: 'top-[0%] right-[0%] sm:top-[2%] sm:right-[4%] lg:top-[2%] lg:right-[3%]',
    anim: { y: [0, -7, 0], duration: 3.8, delay: 0.7 },
    icon: <ReactIcon size={23} />,
  },
  {
    name: 'Next.js', color: '#ffffff',
    posClass: 'top-[15%] right-[0%] sm:top-[26%] sm:right-[2%] lg:top-[31%] lg:right-[0%]',
    anim: { y: [0, 8, 0], duration: 4.8, delay: 1.3 },
    icon: <NextjsIcon size={22} />,
  },
  {
    name: 'Tailwind', color: '#38BDF8',
    posClass: 'top-[15%] left-[0%] sm:top-[24%] sm:left-[2%] lg:top-[24%] lg:left-[0%]',
    anim: { y: [0, -8, 0], duration: 4.5, delay: 0.4 },
    icon: <TailwindIcon size={23} />,
  },
  {
    name: 'Shopify', color: '#95BF46',
    posClass: 'bottom-[15%] left-[0%] sm:bottom-[18%] sm:left-[4%] lg:bottom-[18%] lg:left-[4%]',
    anim: { y: [0, 9, 0], duration: 5.2, delay: 1.8 },
    icon: <ShopifyIcon size={22} />,
  },
  {
    name: 'GitHub', color: '#e6edf3',
    posClass: 'top-[57%] right-[0%] sm:top-[53%] sm:right-[3%] lg:top-[53%] lg:right-[2%]',
    anim: { y: [0, -6, 0], duration: 4.0, delay: 0.9 },
    icon: <GitHubIcon size={21} />,
  },
  {
    name: 'Webflow', color: '#146EF5',
    posClass: 'bottom-[0%] right-[4%] sm:bottom-[3%] sm:right-[6%] lg:bottom-[4%] lg:right-[3%]',
    anim: { y: [0, 7, 0], duration: 4.6, delay: 2.1 },
    icon: <WebflowIcon size={23} />,
  },
  {
    name: 'Framer', color: '#0055FF',
    posClass: 'top-[0%] left-[37%] sm:top-[12%] sm:left-[16%] lg:top-[13%] lg:left-[14%]',
    anim: { y: [0, -10, 0], duration: 3.6, delay: 1.5 },
    icon: <FramerIcon size={22} />,
  },
  {
    name: 'Adobe CC', color: '#EB1000',
    posClass: 'bottom-[0%] left-[4%] sm:bottom-[3%] sm:left-[12%] lg:bottom-[3%] lg:left-[13%]',
    anim: { y: [0, 8, 0], duration: 5.5, delay: 0.2 },
    icon: <AdobeCCIcon size={22} />,
  },
  {
    name: 'WordPress', color: '#21759B',
    posClass: 'top-[60%] left-[0%] sm:top-[60%] sm:left-[1%] lg:top-[63%] lg:left-[0%]',
    anim: { y: [0, -7, 0], duration: 4.3, delay: 2.8 },
    icon: <WordPressIcon size={22} />,
  },
  {
    name: 'TypeScript', color: '#3178C6',
    posClass: 'bottom-[15%] right-[0%] sm:bottom-[22%] sm:right-[1%] lg:bottom-[27%] lg:right-[0%]',
    anim: { y: [0, 6, 0], duration: 4.9, delay: 1.0 },
    icon: <TypeScriptIcon size={21} />,
  },
]

/* ── Floating mini ants around the main mascot (3D depth-of-field layers: far / mid / near) ── */
const floatingMiniAnts: Array<{
  id: string
  posClass: string
  sizeClass: string
  zClass: string
  rotate: number
  opacity: number
  filter: string
  anim: { y: number[]; duration: number; delay: number }
}> = [
  {
    // 1. Far background — high above thorax (plenty of breathing room)
    id: 'mini-ant-top',
    posClass: 'top-[12%] left-[43%] sm:top-[11%] sm:left-[44%] lg:top-[17%] lg:left-[44%]',
    sizeClass: 'w-[30px] sm:w-[40px] lg:w-[50px]',
    zClass: 'z-[6]',
    rotate: -14,
    opacity: 1,
    filter: 'grayscale(100%) blur(0.1px) brightness(0.84)',
    anim: { y: [0, -6, 0], duration: 5.6, delay: 0.2 },
  },
  {
    // 2. Mid-far — higher & further right above the wing (clean gap toward React / Next.js)
    id: 'mini-ant-upper-right',
    posClass: 'top-[17%] left-[64%] sm:top-[16%] sm:left-[64%] lg:top-[17%] lg:left-[64%]',
    sizeClass: 'w-[38px] sm:w-[50px] lg:w-[64px]',
    zClass: 'z-[8]',
    rotate: 9,
    opacity: 0.72,
    filter: 'grayscale(100%) blur(0.6px) brightness(0.92)',
    anim: { y: [0, 8, 0], duration: 5.1, delay: 1.0 },
  },
  {
    // 3. Mid-distance — left side, smaller & airy
    id: 'mini-ant-mid-left',
    posClass: 'top-[43%] left-[12%] sm:top-[43%] sm:left-[14%] lg:top-[44%] lg:left-[18%]',
    sizeClass: 'w-[36px] sm:w-[48px] lg:w-[60px]',
    zClass: 'z-[8]',
    rotate: -7,
    opacity: 0.74,
    filter: 'grayscale(100%) blur(0.5px) brightness(0.94)',
    anim: { y: [0, -7, 0], duration: 4.9, delay: 0.5 },
  },
  {
    // 4. Far background — lower-left below front leg
    id: 'mini-ant-lower-left',
    posClass: 'top-[73%] left-[25%] sm:top-[73%] sm:left-[26%] lg:top-[64%] lg:left-[25%]',
    sizeClass: 'w-[32px] sm:w-[44px] lg:w-[54px]',
    zClass: 'z-[6]',
    rotate: 12,
    opacity: 0.8,
    filter: 'grayscale(100%) blur(0.7px) brightness(0.86)',
    anim: { y: [0, 6, 0], duration: 5.8, delay: 1.5 },
  },
  {
    // 5. Near foreground — sharpest & closest to camera, floating beneath main ant
    id: 'mini-ant-bottom-center',
    posClass: 'top-[68%] left-[47%] sm:top-[68%] sm:left-[47%] lg:top-[69%] lg:left-[47%]',
    sizeClass: 'w-[54px] sm:w-[72px] lg:w-[92px]',
    zClass: 'z-[14]',
    rotate: -6,
    opacity: 0.96,
    filter: 'grayscale(100%) contrast(1.06) brightness(1.06) drop-shadow(0 14px 18px rgba(0,0,0,0.55))',
    anim: { y: [0, -11, 0], duration: 4.4, delay: 0.8 },
  },
]

/* ── Ant Hero Visual ── */
function AntHeroVisual({ mascotImage }: { mascotImage: string }) {
  const isDefaultMascot = mascotImage === DEFAULT_MASCOT
  return (
    <div className="relative w-full max-w-[440px] sm:max-w-[560px] lg:max-w-none mx-auto flex items-center justify-center min-h-[395px] sm:min-h-[490px] lg:min-h-[600px]">

      {/* Rotating orbit rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[280px] h-[280px] sm:w-[410px] sm:h-[410px] lg:w-[540px] lg:h-[540px] rounded-full pointer-events-none"
        style={{ border: '1px solid rgba(26,86,200,0.15)', borderStyle: 'dashed' }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[210px] h-[210px] sm:w-[310px] sm:h-[310px] lg:w-[420px] lg:h-[420px] rounded-full pointer-events-none"
        style={{ border: '1px solid rgba(232,35,26,0.12)', borderStyle: 'dashed' }}
      />

      {/* Wide soft glow — radial falloff without expensive GPU filter blur */}
      <div
        className="absolute z-0 pointer-events-none w-[360px] h-[340px] sm:w-[540px] sm:h-[520px] lg:w-[740px] lg:h-[720px]"
        style={{
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(26,86,200,0.28) 0%, rgba(232,35,26,0.12) 40%, transparent 70%)',
        }}
      />
      {/* Tighter core glow for depth */}
      <div
        className="absolute z-0 pointer-events-none w-[240px] h-[240px] sm:w-[340px] sm:h-[340px] lg:w-[460px] lg:h-[460px]"
        style={{
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(26,86,200,0.22) 0%, transparent 68%)',
        }}
      />

      {/* The ant image — floating, no drop-shadow filter */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 w-[230px] sm:w-[350px] md:w-[400px] lg:w-[560px]"
      >
        {isDefaultMascot ? (
          <Image
            src={mascotImage}
            alt="BrightAnts mascot"
            width={560}
            height={560}
            style={{ height: 'auto', width: '100%', filter: 'grayscale(100%)' }}
            className="object-contain select-none"
            preload
            {...cmsField('home', 'hero', 'mascot_image', 'image', 'Hero Mascot Image')}
          />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={mascotImage}
            alt="BrightAnts mascot"
            width={560}
            height={560}
            style={{ height: 'auto', width: '100%', filter: 'grayscale(100%)' }}
            className="object-contain select-none"
            {...cmsField('home', 'hero', 'mascot_image', 'image', 'Hero Mascot Image')}
          />
        )}
      </motion.div>

      {/* Floating mini ants around the main mascot */}
      {floatingMiniAnts.map((mini) => (
        <motion.div
          key={mini.id}
          animate={{ y: mini.anim.y }}
          transition={{
            duration: mini.anim.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: mini.anim.delay,
          }}
          className={`absolute pointer-events-none select-none ${mini.zClass} ${mini.posClass} ${mini.sizeClass}`}
          style={{ willChange: 'transform' }}
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mascotImage}
            alt=""
            width={96}
            height={96}
            style={{
              width: '100%',
              height: 'auto',
              filter: mini.filter,
              opacity: mini.opacity,
              transform: `rotate(${mini.rotate}deg)`,
            }}
            className="object-contain select-none"
          />
        </motion.div>
      ))}

      {/* Floating tool logo pills — 11 tools scattered around the ant image */}
      {floatingToolPills.map((tool) => (
        <motion.div
          key={tool.name}
          animate={{ y: tool.anim.y }}
          transition={{ duration: tool.anim.duration, repeat: Infinity, ease: 'easeInOut', delay: tool.anim.delay }}
          className={`absolute flex items-center gap-1.5 sm:gap-2 lg:gap-2.5 rounded-full px-2.5 py-1.5 sm:px-3 sm:py-1.5 lg:px-3.5 lg:py-2 border z-20 pointer-events-none ${tool.posClass}`}
          style={{
            background: 'rgba(15,14,18,0.92)',
            borderColor: `${tool.color}48`,
            boxShadow: '0 6px 20px rgba(0,0,0,0.32)',
            willChange: 'transform',
          }}
        >
          <span
            className="flex items-center justify-center flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 lg:w-auto lg:h-auto [&_svg]:max-w-full [&_svg]:max-h-full lg:[&_svg]:max-w-none lg:[&_svg]:max-h-none"
            style={{ color: tool.color }}
          >
            {tool.icon}
          </span>
          <span
            className="font-heading font-semibold text-white text-[12px] sm:text-[14px] whitespace-nowrap"
            style={{ letterSpacing: '-0.01em' }}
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
