'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'
import { motion, type HTMLMotionProps } from 'framer-motion'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'outline' | 'ghost' | 'lime'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
  href?: string
  children?: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-sans font-medium tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/20 disabled:pointer-events-none disabled:opacity-40 cursor-pointer select-none'

    const variants = {
      primary:
        'bg-ink text-parchment hover:bg-pitch border border-ink hover:border-pitch',
      outline:
        'bg-transparent text-ink border border-ink hover:bg-ink hover:text-parchment',
      ghost:
        'bg-transparent text-ink hover:bg-border border border-transparent',
      lime:
        'bg-lime text-white hover:bg-lime-dark border border-lime hover:border-lime-dark',
    }

    const sizes = {
      sm: 'text-[12px] px-4 py-2 rounded-md',
      md: 'text-[14px] px-6 py-3 rounded-md',
      lg: 'text-[16px] px-8 py-4 rounded-md',
    }

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'

export default Button
