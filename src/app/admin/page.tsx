import { getServerSession } from 'next-auth'
import Link from 'next/link'
import { authOptions } from '@/lib/auth'
import { getAdminOverview } from '@/lib/db'
import { formatDateShort } from '@/lib/utils'
import {
  AdminCard,
  AdminLinkButton,
  AdminPageHeader,
  EmptyState,
  StatusBadge,
  inquiryStatusTone,
} from '@/components/admin/ui'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  const [session, overview] = await Promise.all([
    getServerSession(authOptions),
    getAdminOverview(),
  ])

  const { stats, recentInquiries, recentPosts, recentPortfolio, pageCounts } = overview
  const firstName = session?.user?.name?.split(' ')[0] || 'Admin'
  const totalCmsFields = Object.values(pageCounts).reduce((sum, n) => sum + n, 0)

  const kpiCards = [
    {
      label: 'New Inquiries',
      value: stats.newInquiries,
      sub: `${stats.inquiries} total · ${stats.repliedInquiries} replied`,
      href: '/admin/inquiries?status=new',
      highlight: stats.newInquiries > 0,
    },
    {
      label: 'Blog Posts',
      value: stats.posts,
      sub: `${stats.publishedPosts} published · ${stats.draftPosts} drafts`,
      href: '/admin/blog',
    },
    {
      label: 'Portfolio Projects',
      value: stats.totalPortfolioItems,
      sub: `${stats.portfolioItems} live · ${stats.featuredPortfolioItems} featured`,
      href: '/admin/portfolio',
    },
    {
      label: 'Site Pages',
      value: 4,
      sub: `${totalCmsFields} saved CMS fields`,
      href: '/admin/pages',
    },
  ]

  const pipeline = [
    { label: 'New', count: stats.newInquiries, href: '/admin/inquiries?status=new', tone: 'info' as const },
    { label: 'Read', count: stats.readInquiries, href: '/admin/inquiries?status=read', tone: 'warning' as const },
    { label: 'Replied', count: stats.repliedInquiries, href: '/admin/inquiries?status=replied', tone: 'success' as const },
    { label: 'Archived', count: stats.archivedInquiries, href: '/admin/inquiries?status=archived', tone: 'neutral' as const },
  ]

  const quickActions = [
    { href: '/admin/analytics', label: 'Website analytics', desc: 'GA4 visitors, top pages & traffic' },
    { href: '/admin/blog/new', label: 'Write blog post', desc: 'Draft or publish a new article' },
    { href: '/admin/portfolio/new', label: 'Add portfolio project', desc: 'Publish a new case study' },
    { href: '/admin/pages/home', label: 'Edit homepage', desc: 'Hero, services, testimonials & CTA' },
    { href: '/admin/settings', label: 'Site settings', desc: 'Brand info, SEO defaults & social' },
  ]

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={`Welcome back, ${firstName}`}
        description="Everything across BrightAnts inquiries, content, and site pages at a glance."
      />

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className={`group block p-5 rounded-xl border transition-colors duration-150 ${
              card.highlight
                ? 'bg-blue/15 border-blue-light/35 hover:bg-blue/20'
                : 'bg-surface border-white/[0.08] hover:border-white/[0.18]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className={`text-xs font-medium ${card.highlight ? 'text-blue-pale' : 'text-text-secondary'}`}>
                {card.label}
              </span>
              <span className="text-xs text-[#8E8C9E] group-hover:text-text transition-colors" aria-hidden="true">
                →
              </span>
            </div>
            <div className="text-3xl font-heading font-bold text-text tabular-nums">
              {card.value}
            </div>
            <p className={`text-xs mt-1.5 tabular-nums ${card.highlight ? 'text-blue-pale/80' : 'text-[#8E8C9E]'}`}>
              {card.sub}
            </p>
          </Link>
        ))}
      </div>

      {/* Main two-column workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: Recent Inquiries + Recent Content */}
        <div className="lg:col-span-8 space-y-6">
          {/* Recent Inquiries */}
          <AdminCard className="overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08]">
              <div>
                <h2 className="font-heading font-semibold text-sm text-text">
                  Recent Inquiries
                </h2>
                <p className="text-xs text-[#8E8C9E] mt-0.5">
                  Latest contact submissions from your website
                </p>
              </div>
              <Link
                href="/admin/inquiries"
                className="text-xs font-medium text-blue-pale hover:text-text transition-colors"
              >
                View all →
              </Link>
            </div>

            {recentInquiries.length === 0 ? (
              <EmptyState
                title="No inquiries yet"
                description="When visitors submit the contact form, their messages will appear here."
                action={
                  <AdminLinkButton href="/contact" target="_blank" variant="secondary" size="sm">
                    Open contact page ↗
                  </AdminLinkButton>
                }
              />
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {recentInquiries.map((inq) => (
                  <Link
                    key={inq.id}
                    href={`/admin/inquiries/${inq.id}`}
                    className="flex items-start justify-between gap-4 px-5 py-3.5 hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        {inq.status === 'new' && (
                          <span className="size-2 rounded-full bg-blue-light shrink-0" aria-label="Unread" />
                        )}
                        <p className="text-sm font-medium text-text truncate">
                          {inq.name}
                        </p>
                        {inq.company && (
                          <span className="text-xs text-[#8E8C9E] truncate hidden sm:inline">
                            · {inq.company}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-text-secondary truncate mt-0.5">
                        {inq.message}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <StatusBadge tone={inquiryStatusTone(inq.status)}>
                        {inq.status}
                      </StatusBadge>
                      <span className="text-[11px] text-[#8E8C9E] tabular-nums">
                        {formatDateShort(inq.createdAt)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </AdminCard>

          {/* Content Overview: Blog & Portfolio side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Recent Blog Posts */}
            <AdminCard className="overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08]">
                <h2 className="font-heading font-semibold text-sm text-text">
                  Recent Blog Posts
                </h2>
                <Link
                  href="/admin/blog"
                  className="text-xs font-medium text-blue-pale hover:text-text transition-colors"
                >
                  Manage →
                </Link>
              </div>
              {recentPosts.length === 0 ? (
                <EmptyState
                  title="No blog posts"
                  description="Start sharing insights with your first article."
                  action={
                    <AdminLinkButton href="/admin/blog/new" size="sm">
                      Write first post
                    </AdminLinkButton>
                  }
                />
              ) : (
                <div className="divide-y divide-white/[0.06]">
                  {recentPosts.map((post) => (
                    <Link
                      key={post.id}
                      href={`/admin/blog/${post.id}`}
                      className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-white/[0.03] transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-text truncate">
                          {post.title}
                        </p>
                        <p className="text-xs text-[#8E8C9E] mt-0.5 tabular-nums">
                          {post.category} · {formatDateShort(post.updatedAt)}
                        </p>
                      </div>
                      <StatusBadge tone={post.published ? 'success' : 'neutral'}>
                        {post.published ? 'Published' : 'Draft'}
                      </StatusBadge>
                    </Link>
                  ))}
                </div>
              )}
            </AdminCard>

            {/* Portfolio Snapshot */}
            <AdminCard className="overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08]">
                <h2 className="font-heading font-semibold text-sm text-text">
                  Portfolio Projects
                </h2>
                <Link
                  href="/admin/portfolio"
                  className="text-xs font-medium text-blue-pale hover:text-text transition-colors"
                >
                  Manage →
                </Link>
              </div>
              {recentPortfolio.length === 0 ? (
                <EmptyState
                  title="No portfolio projects"
                  description="Showcase your best client work and case studies."
                  action={
                    <AdminLinkButton href="/admin/portfolio/new" size="sm">
                      Add first project
                    </AdminLinkButton>
                  }
                />
              ) : (
                <div className="divide-y divide-white/[0.06]">
                  {recentPortfolio.map((item) => (
                    <Link
                      key={item.id}
                      href={`/admin/portfolio/${item.id}`}
                      className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-white/[0.03] transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-text truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#8E8C9E] truncate mt-0.5">
                          {item.client} · {item.category}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {item.featured && (
                          <StatusBadge tone="warning">Featured</StatusBadge>
                        )}
                        <StatusBadge tone={item.published ? 'success' : 'neutral'}>
                          {item.published ? 'Live' : 'Draft'}
                        </StatusBadge>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </AdminCard>
          </div>
        </div>

        {/* Right column: Inquiry Breakdown + Quick Actions */}
        <div className="lg:col-span-4 space-y-6">
          {/* Inquiry Pipeline */}
          <AdminCard className="p-5">
            <h2 className="font-heading font-semibold text-sm text-text mb-4">
              Inquiry Breakdown
            </h2>
            <div className="space-y-2.5">
              {pipeline.map((row) => (
                <Link
                  key={row.label}
                  href={row.href}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-card/70 hover:bg-card border border-white/[0.06] transition-colors"
                >
                  <StatusBadge tone={row.tone} dot>
                    {row.label}
                  </StatusBadge>
                  <span className="text-sm font-semibold text-text tabular-nums">
                    {row.count}
                  </span>
                </Link>
              ))}
            </div>
          </AdminCard>

          {/* Quick Actions */}
          <AdminCard className="p-5">
            <h2 className="font-heading font-semibold text-sm text-text mb-3">
              Quick Actions
            </h2>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="group flex items-center justify-between gap-3 p-3 rounded-lg bg-card/70 hover:bg-card border border-white/[0.06] hover:border-blue-light/30 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-text group-hover:text-blue-pale transition-colors truncate">
                      {action.label}
                    </p>
                    <p className="text-xs text-[#8E8C9E] truncate mt-0.5">
                      {action.desc}
                    </p>
                  </div>
                  <span className="text-text-secondary group-hover:text-blue-pale shrink-0" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </AdminCard>
        </div>
      </div>
    </div>
  )
}
