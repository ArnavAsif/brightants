import type { PageContent } from '@/types'

export const SERVICES_ACCENT_BLUE = '#1A56C8'
export const SERVICES_ACCENT_RED = '#E8231A'

export interface ServiceCardItem {
  n: string
  name: string
  accent: string
  description: string
  tags: string[]
}

export interface ServiceProcessStep {
  step: string
  title: string
  description: string
}

export interface ServicesPageContent {
  hero: {
    label: string
    headlineHighlight: string
    headlineLine1Rest: string
    headlineLine2: string
    subline: string
  }
  services: ServiceCardItem[]
  process: {
    label: string
    heading: string
    steps: ServiceProcessStep[]
  }
  cta: {
    heading: string
    subheading: string
    primaryText: string
    primaryHref: string
    secondaryText: string
    secondaryHref: string
  }
}

export const SERVICES_DEFAULTS: Record<string, string> = {
  // Hero
  'hero.label': 'What we offer',
  'hero.headline_highlight': 'Full-service',
  'hero.headline_line1_rest': 'design',
  'hero.headline_line2': '& development.',
  'hero.subline':
    'Expert designers and developers across every discipline your agency needs.',

  // Services (1-6 active, 7-8 optional)
  'services.service1_name': 'Web & UI Design',
  'services.service1_accent': SERVICES_ACCENT_BLUE,
  'services.service1_description':
    'From landing pages to full marketing sites — responsive, fast, and conversion-focused. We design in Figma and hand off pixel-perfect to your dev team or build it ourselves. Every layout is optimised for real user behaviour, not just aesthetics. We bring expert-level thinking to every screen.',
  'services.service1_tags': 'Figma, Responsive, Prototyping, Handoff',

  'services.service2_name': 'Shopify Development',
  'services.service2_accent': SERVICES_ACCENT_RED,
  'services.service2_description':
    'Custom Shopify themes, headless builds, app integrations, and performance optimisation. Our expert Shopify developers have worked on 8–9 figure brands and know the platform inside out. We write clean Liquid, build scalable architectures, and keep your store fast. Shopify Plus experience included.',
  'services.service2_tags': 'Liquid, Headless, Shopify Plus, Performance',

  'services.service3_name': 'CRO Test Design',
  'services.service3_accent': SERVICES_ACCENT_BLUE,
  'services.service3_description':
    'Hypothesis-driven test design that moves the needle. We design control and variant, document the hypothesis, and set your team up for statistically significant results. We work alongside your analytics stack and flag what to measure. Post-test iteration designs are included as standard.',
  'services.service3_tags': 'A/B Testing, Conversion, Analytics, Variants',

  'services.service4_name': 'WordPress Development',
  'services.service4_accent': SERVICES_ACCENT_RED,
  'services.service4_description':
    'Bespoke WordPress builds using ACF, custom post types, and clean, maintainable code. From simple marketing sites to complex editorial platforms, we build with the editor experience in mind. Our code is documented, well-structured, and easy to hand back to your team. WooCommerce development available.',
  'services.service4_tags': 'ACF, Custom Themes, WooCommerce, Gutenberg',

  'services.service5_name': 'Design Systems',
  'services.service5_accent': SERVICES_ACCENT_BLUE,
  'services.service5_description':
    'Scalable Figma design systems with component libraries, token architecture, and developer documentation that teams actually adopt and use. We audit existing UI patterns, consolidate duplication, and build a foundation that accelerates future work. We deliver systems built for longevity, not just the launch sprint.',
  'services.service5_tags': 'Figma, Tokens, Documentation, Components',

  'services.service6_name': 'Ongoing Retainers',
  'services.service6_accent': SERVICES_ACCENT_RED,
  'services.service6_description':
    'Retainer-based embedded support for agencies that need a reliable, always-on design and development partner. We join your Slack, use your tools, and show up like a team member. Weekly capacity planning keeps everything predictable. No more last-minute scrambles — just consistent, expert-level output.',
  'services.service6_tags': 'Retainer, Embedded, Slack, Priority SLA',

  // Optional slots 7 & 8 (leave Name empty to hide)
  'services.service7_name': '',
  'services.service7_accent': SERVICES_ACCENT_BLUE,
  'services.service7_description': '',
  'services.service7_tags': '',

  'services.service8_name': '',
  'services.service8_accent': SERVICES_ACCENT_RED,
  'services.service8_description': '',
  'services.service8_tags': '',

  // Process
  'process.label': 'Our process',
  'process.heading': 'How we work with agencies',
  'process.step1_title': 'Brief',
  'process.step1_description':
    'You send us the brief — via email, Notion, Slack, or a quick call. We ask the right questions upfront so nothing is wasted later.',
  'process.step2_title': 'Scope',
  'process.step2_description':
    'We confirm scope, timeline, and format instantly. No back-and-forth chains. One clear document, ready to kick off.',
  'process.step3_title': 'Deliver',
  'process.step3_description':
    'Work lands in your inbox or shared workspace on time, presentation-ready. Revisions handled fast — usually same day.',

  // CTA
  'cta.heading': 'Ready to start your next project?',
  'cta.subheading': "Tell us what you need. We'll get back to you instantly.",
  'cta.primary_text': 'Start a project →',
  'cta.primary_href': '/contact',
  'cta.secondary_text': 'View our work →',
  'cta.secondary_href': '/work',
}

export const SERVICES_SEED_ROWS: Array<{
  page: string
  section: string
  key: string
  value: string
}> = Object.entries(SERVICES_DEFAULTS).map(([fullKey, value]) => {
  const dotIdx = fullKey.indexOf('.')
  return {
    page: 'services',
    section: fullKey.slice(0, dotIdx),
    key: fullKey.slice(dotIdx + 1),
    value,
  }
})

function isSafeHttpOrRelativeUrl(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed) return true
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.startsWith('/\\')) {
    return true
  }
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

function sanitizeHref(value: string, fallback: string): string {
  const trimmed = value.trim()
  if (!trimmed) return fallback
  return isSafeHttpOrRelativeUrl(trimmed) ? trimmed : fallback
}

function normalizeAccent(value: string, fallback: string): string {
  return value === SERVICES_ACCENT_BLUE || value === SERVICES_ACCENT_RED ? value : fallback
}

export function parseServicesContent(rows: PageContent[]): ServicesPageContent {
  const map: Record<string, string> = {}
  for (const row of rows) {
    map[`${row.section}.${row.key}`] = row.value
  }

  const get = (key: string): string => {
    const val = map[key]
    return val !== undefined ? val : (SERVICES_DEFAULTS[key] ?? '')
  }

  const getNonEmpty = (key: string): string => {
    const val = get(key).trim()
    return val || (SERVICES_DEFAULTS[key] ?? '')
  }

  const services: ServiceCardItem[] = []
  for (let i = 1; i <= 8; i++) {
    const name = get(`services.service${i}_name`).trim()
    if (!name) continue
    const fallbackAccent = i % 2 === 1 ? SERVICES_ACCENT_BLUE : SERVICES_ACCENT_RED
    const rawTags = get(`services.service${i}_tags`)
    const tags = rawTags
      .split(/[,\n]/)
      .map((t) => t.trim())
      .filter(Boolean)
    services.push({
      n: String(services.length + 1).padStart(2, '0'),
      name,
      accent: normalizeAccent(get(`services.service${i}_accent`).trim(), fallbackAccent),
      description: get(`services.service${i}_description`).trim(),
      tags,
    })
  }

  const steps: ServiceProcessStep[] = [1, 2, 3].map((i) => ({
    step: String(i).padStart(2, '0'),
    title: getNonEmpty(`process.step${i}_title`),
    description: getNonEmpty(`process.step${i}_description`),
  }))

  return {
    hero: {
      label: getNonEmpty('hero.label'),
      headlineHighlight: getNonEmpty('hero.headline_highlight'),
      headlineLine1Rest: get('hero.headline_line1_rest').trim(),
      headlineLine2: get('hero.headline_line2').trim(),
      subline: getNonEmpty('hero.subline'),
    },
    services,
    process: {
      label: getNonEmpty('process.label'),
      heading: getNonEmpty('process.heading'),
      steps,
    },
    cta: {
      heading: getNonEmpty('cta.heading'),
      subheading: getNonEmpty('cta.subheading'),
      primaryText: getNonEmpty('cta.primary_text'),
      primaryHref: sanitizeHref(get('cta.primary_href'), '/contact'),
      secondaryText: get('cta.secondary_text').trim(),
      secondaryHref: sanitizeHref(get('cta.secondary_href'), '/work'),
    },
  }
}
