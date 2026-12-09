import type { Metadata } from 'next'
import { getCmsPageState } from '@/lib/cms-content'
import VisualCmsEditor from '@/components/admin/VisualCmsEditor'

export const metadata: Metadata = { title: 'Visual Editor — About Us' }
export const dynamic = 'force-dynamic'

export default async function AdminAboutCmsPage() {
  const state = await getCmsPageState('about')
  return <VisualCmsEditor initialState={state} />
}
