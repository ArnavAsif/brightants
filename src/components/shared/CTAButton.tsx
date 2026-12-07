import Link from 'next/link'

interface CTAButtonProps {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  style?: React.CSSProperties
  external?: boolean
}

const sizes = {
  sm:  'px-4 sm:px-5 py-2.5 text-[14px] rounded-lg',
  md:  'px-6 sm:px-7 py-3 sm:py-3.5 text-[14px] sm:text-[16px] rounded-xl',
  lg:  'px-7 sm:px-9 py-3.5 sm:py-4 text-[16px] rounded-xl',
}

/** Primary: blue→red gradient, hover reverses.  Secondary: ghost border. */
export default function CTAButton({ href, children, variant = 'primary', size = 'md', className = '', style, external }: CTAButtonProps) {
  const sizeClass = sizes[size]

  if (variant === 'primary') {
    return (
      <Link
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={`relative inline-flex items-center justify-center gap-2 font-semibold text-white overflow-hidden group ${sizeClass} ${className}`}
        style={{ fontFamily: 'var(--font-figtree)', ...style }}
      >
        <span className="absolute inset-0" style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)' }} />
        <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(90deg, #E8231A, #1A56C8)' }} />
        <span className="relative">{children}</span>
      </Link>
    )
  }

  return (
    <Link
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`inline-flex items-center justify-center gap-2 font-semibold border border-white/[0.18] text-white/80 hover:text-white hover:border-white/30 transition-all duration-300 ${sizeClass} ${className}`}
      style={{ fontFamily: 'var(--font-figtree)', ...style }}
    >
      {children}
    </Link>
  )
}
