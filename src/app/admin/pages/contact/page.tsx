import type { Metadata } from 'next'
import { getCmsPageState } from '@/lib/cms-content'
import VisualCmsEditor from '@/components/admin/VisualCmsEditor'

export const metadata: Metadata = { title: 'Visual Editor — Contact' }
export const dynamic = 'force-dynamic'

export default async function AdminContactCmsPage() {
  const state = await getCmsPageState('contact')
  return <VisualCmsEditor initialState={state} />
}
