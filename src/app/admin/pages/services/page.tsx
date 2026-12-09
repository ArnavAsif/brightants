import type { Metadata } from 'next'
import { getCmsPageState } from '@/lib/cms-content'
import VisualCmsEditor from '@/components/admin/VisualCmsEditor'

export const metadata: Metadata = { title: 'Visual Editor — Services' }
export const dynamic = 'force-dynamic'

export default async function AdminServicesCmsPage() {
  const state = await getCmsPageState('services')
  return <VisualCmsEditor initialState={state} />
}
