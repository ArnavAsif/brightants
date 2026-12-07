'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import Button from './Button'
import { cn } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  message: z.string().min(10, 'Please tell us a bit more'),
  honeypot: z.string().max(0, 'Bot detected'),
})

type FormData = z.infer<typeof schema>

interface ContactFormProps {
  variant?: 'light' | 'dark'
  className?: string
}

export default function ContactForm({ variant = 'light', className }: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const isDark = variant === 'dark'

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await res.json()

      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Something went wrong')
      }

      setStatus('success')
      reset()
    } catch (err: unknown) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Please try again.')
    }
  }

  // Dark variant: uses card bg with proper border
  const inputBase = cn(
    'w-full px-4 py-3.5 text-[16px] rounded-lg outline-none transition-all duration-200',
    isDark
      ? 'bg-[#27252c] border border-[rgba(255,255,255,0.08)] text-text placeholder:text-text-muted focus:border-lime focus:ring-1 focus:ring-lime/20'
      : 'bg-white border border-[#DDDBD3] text-[#0E0E0D] placeholder:text-[#908E88] focus:border-[#0E0E0D]',
  )

  const labelBase = cn(
    'block text-[12px] font-semibold uppercase tracking-wider mb-2',
    isDark ? 'text-[#9A98AA]' : 'text-[#908E88]'
  )

  const errorClass = 'text-red-400 text-xs mt-1'

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="py-16 text-center"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-lime mb-6">
              <svg className="w-5 h-5 text-base" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className={cn('font-heading text-3xl font-semibold mb-3', isDark ? 'text-text' : 'text-[#0E0E0D]')}>
              Message sent.
            </h3>
            <p className={cn('text-sm', isDark ? 'text-text-secondary' : 'text-[#908E88]')}>
              We&apos;ll get back to you instantly.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className={cn('mt-8 text-xs underline underline-offset-4', isDark ? 'text-text-muted' : 'text-[#908E88]')}
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            {/* Honeypot field */}
            <div className="hidden" aria-hidden="true">
              <input tabIndex={-1} autoComplete="off" {...register('honeypot')} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 mb-6">
              <div>
                <label className={labelBase}>Name *</label>
                <input
                  type="text"
                  placeholder="Alex Johnson"
                  className={inputBase}
                  {...register('name')}
                />
                {errors.name && <p className={errorClass}>{errors.name.message}</p>}
              </div>

              <div>
                <label className={labelBase}>Email *</label>
                <input
                  type="email"
                  placeholder="alex@agency.com"
                  className={inputBase}
                  {...register('email')}
                />
                {errors.email && <p className={errorClass}>{errors.email.message}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className={labelBase}>Company</label>
                <input
                  type="text"
                  placeholder="Your agency or company"
                  className={inputBase}
                  {...register('company')}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelBase}>Message *</label>
                <textarea
                  rows={5}
                  placeholder="Tell us about your project, timeline, or what kind of support you need..."
                  className={cn(inputBase, 'resize-none')}
                  {...register('message')}
                />
                {errors.message && <p className={errorClass}>{errors.message.message}</p>}
              </div>
            </div>

            {status === 'error' && (
              <p className="text-red-400 text-sm mb-4">{errorMsg || 'Something went wrong. Please try again.'}</p>
            )}

            <Button
              type="submit"
              variant={isDark ? 'lime' : 'primary'}
              size="lg"
              disabled={status === 'loading'}
              className="w-full sm:w-auto"
            >
              {status === 'loading' ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Sending...
                </>
              ) : (
                'Send message →'
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
