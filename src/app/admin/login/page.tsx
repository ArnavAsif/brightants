'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AlertBanner, adminInputClass, adminLabelClass } from '@/components/admin/ui'

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

type FormData = z.infer<typeof schema>

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setError('')

    const result = await signIn('credentials', {
      email: data.email,
      password: data.password,
      redirect: false,
    })

    if (result?.error) {
      setError('Invalid email or password')
      setLoading(false)
    } else {
      router.push('/admin')
      router.refresh()
    }
  }

  return (
    <div className="min-h-dvh bg-base text-text flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="size-11 mx-auto mb-3 rounded-xl bg-blue flex items-center justify-center font-heading font-bold text-base text-white">
            BA
          </div>
          <h1 className="font-heading text-2xl font-bold text-text text-balance">
            Bright<span className="text-blue-light">Ants</span> Admin
          </h1>
          <p className="text-sm text-text-secondary mt-1 text-pretty">
            Sign in to manage inquiries, content, and settings.
          </p>
        </div>

        {/* Form card */}
        <div className="bg-surface rounded-xl border border-white/[0.08] p-6 sm:p-7 shadow-xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className={adminLabelClass}>
                Email address
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                placeholder="admin@brightants.com"
                className={adminInputClass}
                {...register('email')}
              />
              {errors.email && (
                <p className="text-red-pale text-xs mt-1.5">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="admin-password" className={adminLabelClass}>
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className={`${adminInputClass} pr-16`}
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-text-secondary hover:text-text px-2 py-1 rounded"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-pale text-xs mt-1.5">{errors.password.message}</p>
              )}
            </div>

            {error && <AlertBanner tone="error" message={error} />}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue hover:bg-blue-mid text-white py-2.5 rounded-lg text-sm font-medium border border-blue-light/30 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-light/40 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-xs text-text-secondary hover:text-text transition-colors"
          >
            ← Return to BrightAnts website
          </Link>
        </div>
      </div>
    </div>
  )
}
