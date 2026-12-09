import type { Metadata } from 'next'
import { getCmsPageState } from '@/lib/cms-content'
import VisualCmsEditor from '@/components/admin/VisualCmsEditor'

export const metadata: Metadata = { title: 'Visual Editor — Homepage' }
export const dynamic = 'force-dynamic'

export default async function AdminHomeCmsPage() {
  const state = await getCmsPageState('home')
  return <VisualCmsEditor initialState={state} />
}
