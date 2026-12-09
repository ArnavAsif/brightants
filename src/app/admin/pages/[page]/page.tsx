import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isAllowedCmsPage } from '@/lib/admin-api'
import { getCmsPageDefinition } from '@/lib/cms-schema'
import { getCmsPageState } from '@/lib/cms-content'
import VisualCmsEditor from '@/components/admin/VisualCmsEditor'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ page: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params
  const def = getCmsPageDefinition(page)
  return {
    title: def ? `Visual Editor — ${def.name}` : 'Visual Editor',
  }
}

export default async function DynamicVisualCmsPage({ params }: Props) {
  const { page } = await params
  if (!isAllowedCmsPage(page)) {
    notFound()
  }

  const state = await getCmsPageState(page)
  return <VisualCmsEditor initialState={state} />
}
