'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '@/components/shared/Logo'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

interface HeaderClientProps {
  cms?: Record<string, string>
}

export default function HeaderClient({ cms = {} }: HeaderClientProps) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [openPathname, setOpenPathname] = useState<string | null>(null)
  const open = openPathname === pathname

  const navLinks = [
    { href: '/services', key: 'nav_services', label: cms['header.nav_services'] || 'Services' },
    { href: '/pricing', key: 'nav_pricing', label: cms['header.nav_pricing'] || 'Pricing' },
    { href: '/work', key: 'nav_work', label: cms['header.nav_work'] || 'Work' },
    { href: '/about', key: 'nav_about', label: cms['header.nav_about'] || 'About' },
    { href: '/blog', key: 'nav_blog', label: cms['header.nav_blog'] || 'Blog' },
    { href: '/contact', key: 'nav_contact', label: cms['header.nav_contact'] || 'Contact Us' },
  ]
  const logoSrc = cms['header.logo_image'] || '/logo.png'
  const mobileLogoSrc = cms['header.mobile_logo_image'] || '/logo-mobile.png'
  const ctaText = cms['header.cta_text'] || 'Start a project →'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header
        {...cmsSection('global', 'header', 'Header & Navigation')}
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color,padding] duration-300 ease-out ${
          scrolled ? 'backdrop-blur-xl py-3' : 'py-5'
        }`}
        style={{
          backgroundColor: scrolled ? 'rgba(26, 25, 28, 0.95)' : 'rgba(26, 25, 28, 0)',
          borderBottomColor: scrolled ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0)',
        }}
      >
        <div className="container-site flex items-center justify-between gap-4 lg:gap-8">

          {/* Mobile Logo (< md) */}
          <Link
            href="/"
            className="inline-flex md:hidden items-center flex-shrink-0"
            aria-label="BrightAnts home"
          >
            {mobileLogoSrc === '/logo-mobile.png' ? (
              <Image
                src={mobileLogoSrc}
                alt="BrightAnts"
                width={40}
                height={40}
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
                preload
                {...cmsField('global', 'header', 'mobile_logo_image', 'image', 'Mobile Logo Image')}
              />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={mobileLogoSrc}
                alt="BrightAnts"
                width={40}
                height={40}
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
                {...cmsField('global', 'header', 'mobile_logo_image', 'image', 'Mobile Logo Image')}
              />
            )}
          </Link>

          {/* Desktop Logo (>= md) */}
          <div className="hidden md:inline-flex items-center flex-shrink-0">
            <Logo
              size="md"
              src={logoSrc}
              imgAttrs={cmsField('global', 'header', 'logo_image', 'image', 'Header Logo Image')}
              className="w-[152px] lg:w-[192px] h-auto"
            />
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {navLinks.map(({ href, key, label }) => {
              const active = pathname === href || pathname.startsWith(href + '/')
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative px-2.5 lg:px-4 py-2 text-[14px] lg:text-[16px] font-medium rounded-md transition-all duration-300 group whitespace-nowrap ${
                    active ? 'text-white' : 'text-[#A8A6B8] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-md bg-white/[0.07]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span
                    className="relative"
                    {...cmsField('global', 'header', key, 'text', `Nav Link — ${label}`)}
                  >
                    {label}
                  </span>
                  {/* Blue underline on hover */}
                  <span className="absolute bottom-1 left-4 right-4 h-px bg-gradient-to-r from-[#1A56C8] to-[#E8231A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                </Link>
              )
            })}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <Link
              href="/contact"
              className="relative inline-flex items-center gap-2 text-[14px] lg:text-[16px] font-semibold px-4 lg:px-5 py-2.5 rounded-md overflow-hidden group whitespace-nowrap"
              style={{ fontFamily: 'var(--font-figtree)' }}
            >
              {/* Gradient background */}
              <span className="absolute inset-0 bg-gradient-to-r from-[#1A56C8] to-[#E8231A] transition-opacity duration-300" />
              <span className="absolute inset-0 bg-gradient-to-r from-[#E8231A] to-[#1A56C8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span
                className="relative text-white"
                {...cmsField('global', 'header', 'cta_text', 'text', 'Header CTA Button')}
              >
                {ctaText}
              </span>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 group"
            onClick={() => setOpenPathname(open ? null : pathname)}
            aria-label="Toggle menu"
          >
            <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? 'opacity-0 w-0' : ''}`} />
            <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#1a191c] flex flex-col pt-24 pb-10 px-6 md:hidden"
          >
            {/* Decorative gradient orbs */}
            <div className="absolute top-20 right-8 w-48 h-48 rounded-full bg-[#1A56C8] opacity-10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-24 left-8 w-40 h-40 rounded-full bg-[#E8231A] opacity-10 blur-3xl pointer-events-none" />

            <nav className="flex flex-col gap-2 relative">
              {navLinks.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={href}
                    className="flex items-center justify-between py-4 border-b border-white/[0.07] text-2xl font-heading font-bold text-white hover:text-transparent hover:bg-clip-text"
                    style={{
                      fontFamily: 'var(--font-figtree)',
                    }}
                  >
                    {label}
                    <span className="text-[#1A56C8] text-lg">→</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto">
              <Link
                href="/contact"
                className="relative flex items-center justify-center gap-2 text-[16px] font-semibold py-4 rounded-xl overflow-hidden"
                style={{ fontFamily: 'var(--font-figtree)' }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#1A56C8] to-[#E8231A]" />
                <span className="relative text-white">{ctaText}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
