import { isSafeHttpOrRelativeUrl } from '@/lib/admin-api'

export interface PricingFeatureItem {
  text: string
  included: boolean
}

export interface TestimonialItem {
  id: string
  quote: string
  author: string
  role: string
  avatar: string
}

export const DEFAULT_PLAN_FEATURES: Record<1 | 2 | 3, PricingFeatureItem[]> = {
  1: [
    { text: '42 design hours per month', included: true },
    { text: '1 active project at a time', included: true },
    { text: '48-hour turnaround', included: true },
    { text: 'Unlimited revisions', included: true },
    { text: 'White-label delivery', included: true },
    { text: 'Email support', included: true },
    { text: 'Shopify / WordPress development', included: false },
    { text: 'Slack integration', included: false },
    { text: 'Priority queue', included: false },
  ],
  2: [
    { text: '85 hours per month (design + development)', included: true },
    { text: 'Up to 3 concurrent projects', included: true },
    { text: '24-hour turnaround', included: true },
    { text: 'Unlimited revisions', included: true },
    { text: 'White-label delivery', included: true },
    { text: 'Slack integration', included: true },
    { text: 'Shopify + WordPress development', included: true },
    { text: 'NDA on request', included: true },
    { text: 'Dedicated project manager', included: false },
  ],
  3: [
    { text: '168 hours per month', included: true },
    { text: 'Unlimited concurrent projects', included: true },
    { text: '24-hour + same-day rush available', included: true },
    { text: 'Unlimited revisions', included: true },
    { text: 'White-label delivery', included: true },
    { text: 'Dedicated Slack channel', included: true },
    { text: 'All services included', included: true },
    { text: 'NDA included as standard', included: true },
    { text: 'Dedicated project manager', included: true },
  ],
}

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    quote:
      'BrightAnts has been our secret weapon for two years. Every brief lands exactly right, every time — and faster than I thought possible.',
    author: 'Sarah Chen',
    role: 'Creative Director, Momentum Agency',
    avatar: '',
  },
  {
    id: 't-2',
    quote:
      "I was sceptical about white-label at first. Now I couldn't run my agency without them. Expert quality, agency-beating turnaround times.",
    author: 'James Whitfield',
    role: 'Founder, Apex Digital',
    avatar: '',
  },
  {
    id: 't-3',
    quote:
      'We scaled from 3 to 12 concurrent client projects without hiring a single person. BrightAnts made that possible.',
    author: 'Priya Nair',
    role: 'Head of Design, Velocity Co',
    avatar: '',
  },
  {
    id: 't-4',
    quote:
      'The design quality is genuinely top-tier. Our clients think we have a 20-person in-house team. We have two.',
    author: 'Tom Eriksson',
    role: 'MD, Nordic Digital Studio',
    avatar: '',
  },
]

export function parsePricingFeatures(
  raw: string | undefined,
  fallback: PricingFeatureItem[]
): PricingFeatureItem[] {
  if (!raw || !raw.trim()) return fallback
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return fallback
    return parsed
      .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
      .map((item) => ({
        text: String(item.text ?? '').trim(),
        included: Boolean(item.included),
      }))
      .filter((item) => item.text.length > 0)
  } catch {
    return fallback
  }
}

export function parseTestimonialsList(
  raw: string | undefined,
  fallback: TestimonialItem[] = DEFAULT_TESTIMONIALS
): TestimonialItem[] {
  if (!raw || !raw.trim()) return fallback
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return fallback
    const items = parsed
      .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
      .map((item, idx) => {
        const rawAvatar = String(item.avatar ?? '').trim()
        const safeAvatar =
          rawAvatar && isSafeHttpOrRelativeUrl(rawAvatar) ? rawAvatar : ''
        return {
          id: String(item.id || `t-${idx + 1}`),
          quote: String(item.quote ?? '').trim(),
          author: String(item.author ?? '').trim(),
          role: String(item.role ?? '').trim(),
          avatar: safeAvatar,
        }
      })
      .filter((item) => item.quote.length > 0 || item.author.length > 0)
    return items.length > 0 ? items : fallback
  } catch {
    return fallback
  }
}

export function parsePillsList(
  raw: string | undefined,
  fallback: string[]
): string[] {
  if (!raw || !raw.trim()) return fallback
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return fallback
    return parsed
      .map((item) => String(item ?? '').trim())
      .filter((item) => item.length > 0)
  } catch {
    return fallback
  }
}

export function parsePriceNumber(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback
  const cleaned = raw.replace(/[^0-9.]/g, '')
  const n = Number(cleaned)
  return Number.isFinite(n) && n >= 0 ? Math.round(n) : fallback
}
