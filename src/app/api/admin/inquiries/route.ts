import { NextRequest } from 'next/server'
import { getInquiries } from '@/lib/db'
import { adminError, adminJson, requireAdminSession } from '@/lib/admin-api'

export const dynamic = 'force-dynamic'

const VALID_STATUSES = new Set(['new', 'read', 'replied', 'archived'])

export async function GET(req: NextRequest) {
  const { response } = await requireAdminSession()
  if (response) return response

  try {
    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')
    const q = searchParams.get('q')?.trim().toLowerCase()

    let inquiries = await getInquiries()

    if (status && VALID_STATUSES.has(status)) {
      inquiries = inquiries.filter((inq) => inq.status === status)
    }

    if (q) {
      inquiries = inquiries.filter(
        (inq) =>
          inq.name.toLowerCase().includes(q) ||
          inq.email.toLowerCase().includes(q) ||
          (inq.company ?? '').toLowerCase().includes(q) ||
          inq.message.toLowerCase().includes(q)
      )
    }

    return adminJson({ success: true, data: inquiries })
  } catch (error) {
    console.error('Inquiries GET error:', error)
    return adminError('Failed to fetch inquiries', 500)
  }
}
