import type { PageContent } from '@/types'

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

export interface AboutStat {
  value: string
  label: string
  accent: string
}

export interface AboutTeamMember {
  name: string
  role: string
  photo: string
  linkedin: string
  bio: string
  accent: string
  initials: string
}

export interface AboutValueItem {
  n: string
  title: string
  body: string
  accent: string
}

export interface AboutPageContent {
  hero: {
    label: string
    headlineLine1: string
    headlineLine2: string
    subline: string
  }
  mission: {
    quote: string
    para1: string
    para2: string
    para3: string
  }
  stats: AboutStat[]
  team: {
    label: string
    heading: string
    members: AboutTeamMember[]
  }
  values: {
    label: string
    heading: string
    items: AboutValueItem[]
  }
  cta: {
    heading: string
    buttonText: string
    buttonHref: string
  }
}

export const ABOUT_ACCENT_BLUE = '#1A56C8'
export const ABOUT_ACCENT_RED = '#E8231A'

export const ABOUT_DEFAULTS: Record<string, string> = {
  // Hero
  'hero.label': 'Our story',
  'hero.headline_line1': 'The agency',
  'hero.headline_line2': 'built for agencies.',
  'hero.subline':
    'A remote-first team of expert designers and developers — built from day one to be the most reliable partner an agency can have.',

  // Mission
  'mission.quote':
    'Agencies needed a partner they could actually trust with their client work.',
  'mission.para1':
    'BrightAnts started when its founders kept seeing the same problem: great agencies turning down work because they were at capacity — or worse, taking on work and overstretching their teams, hurting quality and burning people out.',
  'mission.para2':
    "The solution wasn't more freelancers. What agencies needed was a partner — a team that behaved like an extension of their own studio, with the reliability of an in-house hire and the flexibility of a contractor.",
  'mission.para3':
    "We're a small, expert team who've spent years inside agencies and startups. We know how briefs work, how timelines compress, and how to deliver work that survives client review.",

  // Stats
  'stats.stat1_value': '50+',
  'stats.stat1_label': 'Projects delivered',
  'stats.stat2_value': '24h',
  'stats.stat2_label': 'Avg. turnaround',
  'stats.stat3_value': '100%',
  'stats.stat3_label': 'Expert talent',
  'stats.stat4_value': '98%',
  'stats.stat4_label': 'Client retention',

  // Team
  'team.label': 'The team',
  'team.heading': 'Expert. Remote. Reliable.',

  'team.member1_name': 'Alex M.',
  'team.member1_role': 'Lead Designer',
  'team.member1_photo': 'https://i.pravatar.cc/600?img=47',
  'team.member1_linkedin': 'https://linkedin.com/in/alexm-brightants',
  'team.member1_bio':
    'Ex-agency creative lead with 10+ years designing for global brands. Figma power user and design systems specialist.',
  'team.member1_accent': ABOUT_ACCENT_BLUE,

  'team.member2_name': 'Sam K.',
  'team.member2_role': 'Lead Developer',
  'team.member2_photo': 'https://i.pravatar.cc/600?img=11',
  'team.member2_linkedin': 'https://linkedin.com/in/samk-brightants',
  'team.member2_bio':
    'Expert full-stack developer specialising in Shopify and WordPress. Clean code, fast builds, zero fuss.',
  'team.member2_accent': ABOUT_ACCENT_RED,

  'team.member3_name': 'Jordan L.',
  'team.member3_role': 'CRO Specialist',
  'team.member3_photo': 'https://i.ibb.co.com/s9qbGM6K/image-png-5c57df48.jpg',
  'team.member3_linkedin': 'https://linkedin.com/in/jordanl-brightants',
  'team.member3_bio':
    'Conversion rate optimisation lead with a background in behavioural psychology and data-driven test design.',
  'team.member3_accent': ABOUT_ACCENT_BLUE,

  // Optional 4th team member slot (leave name blank to keep 3 cards)
  'team.member4_name': '',
  'team.member4_role': '',
  'team.member4_photo': '',
  'team.member4_linkedin': '',
  'team.member4_bio': '',
  'team.member4_accent': ABOUT_ACCENT_RED,

  // Values
  'values.label': 'How we operate',
  'values.heading': 'What we stand for',
  'values.value1_title': 'Quality',
  'values.value1_body':
    "We don't do good enough. Every piece of work we deliver is something we'd be proud to put our name on — because often, our clients are putting theirs on it.",
  'values.value2_title': 'Speed',
  'values.value2_body':
    'Fast turnaround isn\'t a sales promise — it\'s structural. We built our team specifically so "24 hours" is the default, not the exception.',
  'values.value3_title': 'Transparency',
  'values.value3_body':
    "If a brief is unclear, we say so. If a timeline is unrealistic, we'll flag it. We treat clients as partners, not transactions.",
  'values.value4_title': 'Partnership',
  'values.value4_body':
    'The best overflow partner is one nobody notices. We integrate seamlessly, adopt your process, and let your agency take all the credit.',

  // CTA
  'cta.heading': 'Sound like the right fit?',
  'cta.button_text': 'Start a conversation →',
  'cta.button_href': 'https://wa.me/8801309296713',
}

export const ABOUT_SEED_ROWS: Array<{
  page: string
  section: string
  key: string
  value: string
}> = Object.entries(ABOUT_DEFAULTS).map(([fullKey, value]) => {
  const dotIdx = fullKey.indexOf('.')
  return {
    page: 'about',
    section: fullKey.slice(0, dotIdx),
    key: fullKey.slice(dotIdx + 1),
    value,
  }
})

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'BA'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function normalizeAccent(value: string, fallback: string): string {
  return value === ABOUT_ACCENT_BLUE || value === ABOUT_ACCENT_RED ? value : fallback
}

function sanitizeUrl(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) return ''
  return isSafeHttpOrRelativeUrl(trimmed) ? trimmed : ''
}

export function parseAboutContent(rows: PageContent[]): AboutPageContent {
  const map: Record<string, string> = {}
  for (const row of rows) {
    map[`${row.section}.${row.key}`] = row.value
  }

  const get = (key: string): string => {
    const val = map[key]
    return val !== undefined ? val : (ABOUT_DEFAULTS[key] ?? '')
  }

  const getNonEmpty = (key: string): string => {
    const val = get(key).trim()
    return val || (ABOUT_DEFAULTS[key] ?? '')
  }

  const stats: AboutStat[] = [
    { value: getNonEmpty('stats.stat1_value'), label: getNonEmpty('stats.stat1_label'), accent: ABOUT_ACCENT_BLUE },
    { value: getNonEmpty('stats.stat2_value'), label: getNonEmpty('stats.stat2_label'), accent: ABOUT_ACCENT_RED },
    { value: getNonEmpty('stats.stat3_value'), label: getNonEmpty('stats.stat3_label'), accent: ABOUT_ACCENT_BLUE },
    { value: getNonEmpty('stats.stat4_value'), label: getNonEmpty('stats.stat4_label'), accent: ABOUT_ACCENT_RED },
  ]

  const defaultAccents = [ABOUT_ACCENT_BLUE, ABOUT_ACCENT_RED, ABOUT_ACCENT_BLUE, ABOUT_ACCENT_RED]
  const members: AboutTeamMember[] = []
  for (let i = 1; i <= 4; i++) {
    const name = get(`team.member${i}_name`).trim()
    if (!name) continue
    members.push({
      name,
      role: get(`team.member${i}_role`).trim(),
      photo: sanitizeUrl(get(`team.member${i}_photo`)),
      linkedin: sanitizeUrl(get(`team.member${i}_linkedin`)),
      bio: get(`team.member${i}_bio`).trim(),
      accent: normalizeAccent(get(`team.member${i}_accent`).trim(), defaultAccents[i - 1]),
      initials: computeInitials(name),
    })
  }

  const values: AboutValueItem[] = [
    { n: '01', title: getNonEmpty('values.value1_title'), body: getNonEmpty('values.value1_body'), accent: ABOUT_ACCENT_BLUE },
    { n: '02', title: getNonEmpty('values.value2_title'), body: getNonEmpty('values.value2_body'), accent: ABOUT_ACCENT_RED },
    { n: '03', title: getNonEmpty('values.value3_title'), body: getNonEmpty('values.value3_body'), accent: ABOUT_ACCENT_BLUE },
    { n: '04', title: getNonEmpty('values.value4_title'), body: getNonEmpty('values.value4_body'), accent: ABOUT_ACCENT_RED },
  ]

  const rawHref = sanitizeUrl(get('cta.button_href'))

  return {
    hero: {
      label: getNonEmpty('hero.label'),
      headlineLine1: getNonEmpty('hero.headline_line1'),
      headlineLine2: get('hero.headline_line2').trim(),
      subline: getNonEmpty('hero.subline'),
    },
    mission: {
      quote: getNonEmpty('mission.quote'),
      para1: getNonEmpty('mission.para1'),
      para2: get('mission.para2').trim(),
      para3: get('mission.para3').trim(),
    },
    stats,
    team: {
      label: getNonEmpty('team.label'),
      heading: getNonEmpty('team.heading'),
      members,
    },
    values: {
      label: getNonEmpty('values.label'),
      heading: getNonEmpty('values.heading'),
      items: values,
    },
    cta: {
      heading: getNonEmpty('cta.heading'),
      buttonText: getNonEmpty('cta.button_text'),
      buttonHref: rawHref || '/contact',
    },
  }
}
