import type { Metadata } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { getAdminStats } from '@/lib/db'
import AdminLayoutClient from '@/components/admin/AdminLayoutClient'
import SessionProvider from './SessionProvider'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: {
    default: 'Admin — BrightAnts',
    template: '%s | Admin — BrightAnts',
  },
  robots: { index: false, follow: false },
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  let unreadInquiries = 0
  const userRole = (session?.user as { role?: string } | undefined)?.role
  if (session?.user && userRole === 'admin') {
    try {
      const stats = await getAdminStats()
      unreadInquiries = stats.newInquiries
    } catch {
      unreadInquiries = 0
    }
  }

  return (
    <SessionProvider session={session}>
      <AdminLayoutClient initialUnreadInquiries={unreadInquiries}>
        {children}
      </AdminLayoutClient>
    </SessionProvider>
  )
}
