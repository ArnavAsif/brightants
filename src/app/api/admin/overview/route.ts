import { getAdminStats } from '@/lib/db'
import { adminError, adminJson, requireAdminSession } from '@/lib/admin-api'

export const dynamic = 'force-dynamic'

export async function GET() {
  const { response } = await requireAdminSession()
  if (response) return response

  try {
    const stats = await getAdminStats()
    return adminJson({ success: true, data: stats })
  } catch (error) {
    console.error('Admin overview GET error:', error)
    return adminError('Failed to fetch dashboard stats', 500)
  }
}
