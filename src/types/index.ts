export interface Inquiry {
  id: string
  name: string
  email: string
  company: string | null
  message: string
  status: 'new' | 'read' | 'replied' | 'archived'
  notes: string | null
  createdAt: Date
  updatedAt: Date
}

export interface BlogPost {
  id: string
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
  createdAt: Date
  updatedAt: Date
  publishedAt: Date | null
}

export interface PageContent {
  id: string
  page: string
  section: string
  key: string
  value: string
}

export interface SiteSettings {
  id: string
  key: string
  value: string
}

export interface ContactFormData {
  name: string
  email: string
  company: string
  message: string
  honeypot?: string
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export type InquiryStatus = 'new' | 'read' | 'replied' | 'archived'
