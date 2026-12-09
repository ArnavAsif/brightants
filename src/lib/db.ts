import {
  getSupabaseAdmin,
  isSupabaseConfigured,
  warnSupabaseUnconfigured,
} from './supabase'
import { isValidUuid } from './admin-api'
import type {
  BlogPost,
  Inquiry,
  InquiryStatus,
  PageContent,
  SiteSettings,
} from '@/types'

export interface UserRecord {
  id: string
  email: string
  password: string
  name: string
  role: string
  createdAt: Date
  updatedAt: Date
}

export interface PortfolioItem {
  id: string
  slug: string
  title: string
  client: string
  category: string
  description: string
  challenge: string | null
  solution: string | null
  tags: string
  coverImage: string | null
  images: string
  link: string | null
  featured: boolean
  order: number
  published: boolean
  createdAt: Date
  updatedAt: Date
}

type DbRow = Record<string, unknown>

function toJsonString(value: unknown): string {
  if (typeof value === 'string') return value
  return JSON.stringify(Array.isArray(value) ? value : [])
}

function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String)
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value)
      return Array.isArray(parsed) ? parsed.map(String) : []
    } catch {
      return []
    }
  }
  return []
}

function mapUser(row: DbRow): UserRecord {
  return {
    id: String(row.id),
    email: String(row.email),
    password: String(row.password),
    name: String(row.name),
    role: String(row.role ?? 'admin'),
    createdAt: new Date(String(row.created_at)),
    updatedAt: new Date(String(row.updated_at)),
  }
}

function mapInquiry(row: DbRow): Inquiry {
  return {
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    company: (row.company as string | null) ?? null,
    message: String(row.message),
    status: (row.status as InquiryStatus) ?? 'new',
    notes: (row.notes as string | null) ?? null,
    createdAt: new Date(String(row.created_at)),
    updatedAt: new Date(String(row.updated_at)),
  }
}

function mapBlogPost(row: DbRow): BlogPost {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt ?? ''),
    content: String(row.content),
    coverImage: (row.cover_image as string | null) ?? null,
    category: String(row.category ?? 'Insights'),
    published: Boolean(row.published),
    seoTitle: (row.seo_title as string | null) ?? null,
    seoDesc: (row.seo_desc as string | null) ?? null,
    author: String(row.author ?? 'BrightAnts Team'),
    readTime: Number(row.read_time ?? 5),
    createdAt: new Date(String(row.created_at)),
    updatedAt: new Date(String(row.updated_at)),
    publishedAt: row.published_at ? new Date(String(row.published_at)) : null,
  }
}

function mapPortfolioItem(row: DbRow): PortfolioItem {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    client: String(row.client),
    category: String(row.category),
    description: String(row.description),
    challenge: (row.challenge as string | null) ?? null,
    solution: (row.solution as string | null) ?? null,
    tags: toJsonString(row.tags),
    coverImage: (row.cover_image as string | null) ?? null,
    images: toJsonString(row.images),
    link: (row.link as string | null) ?? null,
    featured: Boolean(row.featured),
    order: Number(row.sort_order ?? 0),
    published: Boolean(row.published),
    createdAt: new Date(String(row.created_at)),
    updatedAt: new Date(String(row.updated_at)),
  }
}

function mapPageContent(row: DbRow): PageContent {
  return {
    id: String(row.id),
    page: String(row.page),
    section: String(row.section),
    key: String(row.key),
    value: String(row.value),
  }
}

function mapSiteSetting(row: DbRow): SiteSettings {
  return {
    id: String(row.id),
    key: String(row.key),
    value: String(row.value),
  }
}

function throwIfError(error: { message: string; code?: string } | null) {
  if (!error) return
  const err = new Error(error.message) as Error & { code?: string }
  err.code = error.code
  throw err
}

// ---------- Public safe read helpers (gracefully return fallback if unconfigured) ----------

async function safePublicQuery<T>(
  label: string,
  fallback: T,
  fn: () => Promise<T>
): Promise<T> {
  if (!isSupabaseConfigured()) {
    warnSupabaseUnconfigured(label)
    return fallback
  }

  try {
    return await fn()
  } catch (error) {
    console.error(`[brightants] ${label} query failed:`, error)
    return fallback
  }
}

// ---------- Users ----------

export async function getUserByEmail(email: string): Promise<UserRecord | null> {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .maybeSingle()
  throwIfError(error)
  return data ? mapUser(data) : null
}

// ---------- Portfolio ----------

export async function getPortfolioItems(options?: {
  publishedOnly?: boolean
  featuredOnly?: boolean
  category?: string
  limit?: number
}): Promise<PortfolioItem[]> {
  return safePublicQuery('portfolio_items', [], async () => {
    const supabase = getSupabaseAdmin()
    let query = supabase
      .from('portfolio_items')
      .select('*')
      .order('sort_order', { ascending: true })

    if (options?.publishedOnly) query = query.eq('published', true)
    if (options?.featuredOnly) query = query.eq('featured', true)
    if (options?.category) query = query.eq('category', options.category)
    if (options?.limit) query = query.limit(options.limit)

    const { data, error } = await query
    throwIfError(error)
    return (data ?? []).map(mapPortfolioItem)
  })
}

export async function getPublishedPortfolioSlugs(): Promise<string[]> {
  return safePublicQuery('portfolio_slugs', [], async () => {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('slug')
      .eq('published', true)
    throwIfError(error)
    return (data ?? []).map((r) => String(r.slug))
  })
}

export async function getPortfolioItemBySlug(
  slug: string,
  options?: { publishedOnly?: boolean }
): Promise<PortfolioItem | null> {
  return safePublicQuery('portfolio_by_slug', null, async () => {
    const supabase = getSupabaseAdmin()
    let query = supabase
      .from('portfolio_items')
      .select('*')
      .eq('slug', slug)

    if (options?.publishedOnly) query = query.eq('published', true)

    const { data, error } = await query.maybeSingle()
    throwIfError(error)
    return data ? mapPortfolioItem(data) : null
  })
}

export async function getRelatedPortfolioItems(
  category: string,
  excludeId: string,
  limit = 3
): Promise<PortfolioItem[]> {
  return safePublicQuery('related_portfolio', [], async () => {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .eq('published', true)
      .eq('category', category)
      .neq('id', excludeId)
      .order('sort_order', { ascending: true })
      .limit(limit)
    throwIfError(error)
    return (data ?? []).map(mapPortfolioItem)
  })
}

export async function getPortfolioItemById(id: string): Promise<PortfolioItem | null> {
  if (!isValidUuid(id) || !isSupabaseConfigured()) return null
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('portfolio_items')
    .select('*')
    .eq('id', id)
    .maybeSingle()
  throwIfError(error)
  return data ? mapPortfolioItem(data) : null
}

export async function createPortfolioItem(input: {
  slug: string
  title: string
  client: string
  category: string
  description: string
  challenge?: string | null
  solution?: string | null
  tags?: unknown
  coverImage?: string | null
  images?: unknown
  link?: string | null
  featured?: boolean
  order?: number
  published?: boolean
}): Promise<PortfolioItem> {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('portfolio_items')
    .insert({
      slug: input.slug,
      title: input.title,
      client: input.client,
      category: input.category,
      description: input.description,
      challenge: input.challenge || null,
      solution: input.solution || null,
      tags: toStringArray(input.tags),
      cover_image: input.coverImage || null,
      images: toStringArray(input.images),
      link: input.link || null,
      featured: input.featured ?? false,
      sort_order: Number.isFinite(input.order) ? Number(input.order) : 0,
      published: input.published ?? true,
    })
    .select('*')
    .single()
  throwIfError(error)
  return mapPortfolioItem(data)
}

export async function updatePortfolioItem(
  id: string,
  input: Partial<{
    slug: string
    title: string
    client: string
    category: string
    description: string
    challenge: string | null
    solution: string | null
    tags: unknown
    coverImage: string | null
    images: unknown
    link: string | null
    featured: boolean
    order: number
    published: boolean
  }>
): Promise<PortfolioItem | null> {
  if (!isValidUuid(id)) return null
  const supabase = getSupabaseAdmin()
  const payload: DbRow = {}
  if (input.slug !== undefined) payload.slug = input.slug
  if (input.title !== undefined) payload.title = input.title
  if (input.client !== undefined) payload.client = input.client
  if (input.category !== undefined) payload.category = input.category
  if (input.description !== undefined) payload.description = input.description
  if (input.challenge !== undefined) payload.challenge = input.challenge || null
  if (input.solution !== undefined) payload.solution = input.solution || null
  if (input.tags !== undefined) payload.tags = toStringArray(input.tags)
  if (input.coverImage !== undefined) payload.cover_image = input.coverImage || null
  if (input.images !== undefined) payload.images = toStringArray(input.images)
  if (input.link !== undefined) payload.link = input.link || null
  if (input.featured !== undefined) payload.featured = input.featured
  if (input.order !== undefined) {
    payload.sort_order = Number.isFinite(input.order) ? Number(input.order) : 0
  }
  if (input.published !== undefined) payload.published = input.published

  const { data, error } = await supabase
    .from('portfolio_items')
    .update(payload)
    .eq('id', id)
    .select('*')
    .maybeSingle()
  throwIfError(error)
  return data ? mapPortfolioItem(data) : null
}

export async function deletePortfolioItem(id: string): Promise<boolean> {
  if (!isValidUuid(id)) return false
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('portfolio_items')
    .delete()
    .eq('id', id)
    .select('id')
  throwIfError(error)
  return (data?.length ?? 0) > 0
}

// ---------- Blog Posts ----------

export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  return safePublicQuery('blog_posts', [], async () => {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false })
    throwIfError(error)
    return (data ?? []).map(mapBlogPost)
  })
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  if (!isSupabaseConfigured()) {
    warnSupabaseUnconfigured('admin_blog_posts')
    return []
  }
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .order('updated_at', { ascending: false })
  throwIfError(error)
  return (data ?? []).map(mapBlogPost)
}

export async function getPublishedBlogSlugs(): Promise<string[]> {
  return safePublicQuery('blog_slugs', [], async () => {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('slug')
      .eq('published', true)
    throwIfError(error)
    return (data ?? []).map((r) => String(r.slug))
  })
}

export async function getBlogPostBySlug(
  slug: string,
  options?: { publishedOnly?: boolean }
): Promise<BlogPost | null> {
  return safePublicQuery('blog_by_slug', null, async () => {
    const supabase = getSupabaseAdmin()
    let query = supabase.from('blog_posts').select('*').eq('slug', slug)
    if (options?.publishedOnly) query = query.eq('published', true)
    const { data, error } = await query.maybeSingle()
    throwIfError(error)
    return data ? mapBlogPost(data) : null
  })
}

export async function getRelatedBlogPosts(
  category: string,
  currentSlug: string,
  limit = 2
): Promise<BlogPost[]> {
  return safePublicQuery('related_blog_posts', [], async () => {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .eq('category', category)
      .neq('slug', currentSlug)
      .order('published_at', { ascending: false })
      .limit(limit)
    throwIfError(error)
    return (data ?? []).map(mapBlogPost)
  })
}

export async function getBlogPostById(id: string): Promise<BlogPost | null> {
  if (!isValidUuid(id) || !isSupabaseConfigured()) return null
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('id', id)
    .maybeSingle()
  throwIfError(error)
  return data ? mapBlogPost(data) : null
}

export async function createBlogPost(input: {
  slug: string
  title: string
  excerpt: string
  content: string
  coverImage?: string | null
  category: string
  published: boolean
  seoTitle?: string | null
  seoDesc?: string | null
  author: string
  readTime: number
  publishedAt?: string | null
}): Promise<BlogPost> {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('blog_posts')
    .insert({
      slug: input.slug,
      title: input.title,
      excerpt: input.excerpt,
      content: input.content,
      cover_image: input.coverImage ?? null,
      category: input.category,
      published: input.published,
      seo_title: input.seoTitle ?? null,
      seo_desc: input.seoDesc ?? null,
      author: input.author,
      read_time: input.readTime,
      published_at: input.publishedAt ? new Date(input.publishedAt).toISOString() : null,
    })
    .select('*')
    .single()
  throwIfError(error)
  return mapBlogPost(data)
}

export async function updateBlogPost(
  id: string,
  input: Partial<{
    slug: string
    title: string
    excerpt: string
    content: string
    coverImage: string | null
    category: string
    published: boolean
    seoTitle: string | null
    seoDesc: string | null
    author: string
    readTime: number
    publishedAt: string | null
  }>
): Promise<BlogPost | null> {
  if (!isValidUuid(id)) return null
  const supabase = getSupabaseAdmin()
  const payload: DbRow = {}
  if (input.slug !== undefined) payload.slug = input.slug
  if (input.title !== undefined) payload.title = input.title
  if (input.excerpt !== undefined) payload.excerpt = input.excerpt
  if (input.content !== undefined) payload.content = input.content
  if (input.coverImage !== undefined) payload.cover_image = input.coverImage
  if (input.category !== undefined) payload.category = input.category
  if (input.published !== undefined) payload.published = input.published
  if (input.seoTitle !== undefined) payload.seo_title = input.seoTitle
  if (input.seoDesc !== undefined) payload.seo_desc = input.seoDesc
  if (input.author !== undefined) payload.author = input.author
  if (input.readTime !== undefined) payload.read_time = input.readTime
  if (input.publishedAt !== undefined) {
    payload.published_at = input.publishedAt
      ? new Date(input.publishedAt).toISOString()
      : null
  }

  const { data, error } = await supabase
    .from('blog_posts')
    .update(payload)
    .eq('id', id)
    .select('*')
    .maybeSingle()
  throwIfError(error)
  return data ? mapBlogPost(data) : null
}

export async function deleteBlogPost(id: string): Promise<boolean> {
  if (!isValidUuid(id)) return false
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('blog_posts')
    .delete()
    .eq('id', id)
    .select('id')
  throwIfError(error)
  return (data?.length ?? 0) > 0
}

// ---------- Inquiries ----------

export async function getInquiries(limit?: number): Promise<Inquiry[]> {
  if (!isSupabaseConfigured()) {
    warnSupabaseUnconfigured('inquiries')
    return []
  }
  const supabase = getSupabaseAdmin()
  let query = supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })
  if (limit) query = query.limit(limit)
  const { data, error } = await query
  throwIfError(error)
  return (data ?? []).map(mapInquiry)
}

export async function getInquiryById(id: string): Promise<Inquiry | null> {
  if (!isValidUuid(id)) return null
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .eq('id', id)
    .maybeSingle()
  throwIfError(error)
  return data ? mapInquiry(data) : null
}

export async function createInquiry(input: {
  name: string
  email: string
  company?: string | null
  message: string
  status?: InquiryStatus
}): Promise<Inquiry> {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('inquiries')
    .insert({
      name: input.name,
      email: input.email,
      company: input.company || null,
      message: input.message,
      status: input.status ?? 'new',
    })
    .select('*')
    .single()
  throwIfError(error)
  return mapInquiry(data)
}

export async function updateInquiry(
  id: string,
  input: Partial<{ status: InquiryStatus; notes: string | null }>
): Promise<Inquiry | null> {
  if (!isValidUuid(id)) return null
  const supabase = getSupabaseAdmin()
  const payload: DbRow = {}
  if (input.status !== undefined) payload.status = input.status
  if (input.notes !== undefined) payload.notes = input.notes

  const { data, error } = await supabase
    .from('inquiries')
    .update(payload)
    .eq('id', id)
    .select('*')
    .maybeSingle()
  throwIfError(error)
  return data ? mapInquiry(data) : null
}

export async function deleteInquiry(id: string): Promise<boolean> {
  if (!isValidUuid(id)) return false
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('inquiries')
    .delete()
    .eq('id', id)
    .select('id')
  throwIfError(error)
  return (data?.length ?? 0) > 0
}

// ---------- Page Contents ----------

export async function getPageContents(page: string): Promise<PageContent[]> {
  return safePublicQuery('page_contents', [], async () => {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from('page_contents')
      .select('*')
      .eq('page', page)
    throwIfError(error)
    return (data ?? []).map(mapPageContent)
  })
}

export async function upsertPageContents(
  page: string,
  entries: Array<{ section: string; key: string; value: string }>
): Promise<number> {
  if (entries.length === 0) return 0
  const supabase = getSupabaseAdmin()
  const rows = entries.map((e) => ({
    page,
    section: e.section,
    key: e.key,
    value: e.value,
  }))
  const { error } = await supabase
    .from('page_contents')
    .upsert(rows, { onConflict: 'page,section,key' })
  throwIfError(error)
  return rows.length
}

export async function deletePageContentSection(
  page: string,
  section: string
): Promise<number> {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('page_contents')
    .delete()
    .eq('page', page)
    .eq('section', section)
    .select('id')
  throwIfError(error)
  return data?.length ?? 0
}

// ---------- Site Settings ----------

export async function getSiteSettings(): Promise<SiteSettings[]> {
  if (!isSupabaseConfigured()) {
    warnSupabaseUnconfigured('site_settings')
    return []
  }
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase.from('site_settings').select('*')
  throwIfError(error)
  return (data ?? []).map(mapSiteSetting)
}

export async function getSiteSettingsMap(): Promise<Record<string, string>> {
  return safePublicQuery('site_settings_map', {}, async () => {
    const rows = await getSiteSettings()
    const map: Record<string, string> = {}
    for (const row of rows) {
      map[row.key] = row.value
    }
    return map
  })
}

export async function getPageContentCounts(): Promise<Record<string, number>> {
  if (!isSupabaseConfigured()) {
    warnSupabaseUnconfigured('page_content_counts')
    return {}
  }
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase.from('page_contents').select('page')
  throwIfError(error)
  const counts: Record<string, number> = {}
  for (const row of data ?? []) {
    const p = String(row.page)
    counts[p] = (counts[p] ?? 0) + 1
  }
  return counts
}

export async function upsertSiteSettings(
  settings: Record<string, string>
): Promise<void> {
  const rows = Object.entries(settings).map(([key, value]) => ({
    key,
    value: String(value),
  }))
  if (rows.length === 0) return
  const supabase = getSupabaseAdmin()
  const { error } = await supabase
    .from('site_settings')
    .upsert(rows, { onConflict: 'key' })
  throwIfError(error)
}

// ---------- Admin Dashboard Stats ----------

export async function getAdminStats() {
  if (!isSupabaseConfigured()) {
    warnSupabaseUnconfigured('admin_stats')
    return {
      inquiries: 0,
      newInquiries: 0,
      readInquiries: 0,
      repliedInquiries: 0,
      archivedInquiries: 0,
      posts: 0,
      publishedPosts: 0,
      draftPosts: 0,
      portfolioItems: 0,
      totalPortfolioItems: 0,
      featuredPortfolioItems: 0,
    }
  }

  const supabase = getSupabaseAdmin()
  const [
    inqAll,
    postsAll,
    portfolioAll,
  ] = await Promise.all([
    supabase.from('inquiries').select('status'),
    supabase.from('blog_posts').select('published'),
    supabase.from('portfolio_items').select('published, featured'),
  ])

  throwIfError(inqAll.error)
  throwIfError(postsAll.error)
  throwIfError(portfolioAll.error)

  const inquiriesRows = inqAll.data ?? []
  const postsRows = postsAll.data ?? []
  const portfolioRows = portfolioAll.data ?? []

  const newInquiries = inquiriesRows.filter((r) => r.status === 'new').length
  const readInquiries = inquiriesRows.filter((r) => r.status === 'read').length
  const repliedInquiries = inquiriesRows.filter((r) => r.status === 'replied').length
  const archivedInquiries = inquiriesRows.filter((r) => r.status === 'archived').length

  const publishedPosts = postsRows.filter((r) => r.published).length
  const publishedPortfolio = portfolioRows.filter((r) => r.published).length
  const featuredPortfolio = portfolioRows.filter((r) => r.featured).length

  return {
    inquiries: inquiriesRows.length,
    newInquiries,
    readInquiries,
    repliedInquiries,
    archivedInquiries,
    posts: postsRows.length,
    publishedPosts,
    draftPosts: postsRows.length - publishedPosts,
    portfolioItems: publishedPortfolio,
    totalPortfolioItems: portfolioRows.length,
    featuredPortfolioItems: featuredPortfolio,
  }
}

export async function getAdminOverview() {
  const [stats, recentInquiries, allPosts, allPortfolio, pageCounts] =
    await Promise.all([
      getAdminStats(),
      getInquiries(5),
      getAllBlogPosts(),
      getPortfolioItems(),
      getPageContentCounts(),
    ])

  return {
    stats,
    recentInquiries,
    recentPosts: allPosts.slice(0, 5),
    recentPortfolio: allPortfolio.slice(0, 5),
    pageCounts,
  }
}
