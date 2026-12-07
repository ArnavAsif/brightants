import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getInquiryById, updateInquiry } from '@/lib/db'
import InquiryDetailClient from './InquiryDetailClient'

export const metadata: Metadata = { title: 'Inquiry Details' }
export const dynamic = 'force-dynamic'

export default async function InquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const inquiry = await getInquiryById(id)
  if (!inquiry) notFound()

  let effectiveStatus = inquiry.status
  if (inquiry.status === 'new') {
    await updateInquiry(inquiry.id, { status: 'read' })
    effectiveStatus = 'read'
  }

  return (
    <InquiryDetailClient
      initialInquiry={{
        ...inquiry,
        status: effectiveStatus,
        createdAt: inquiry.createdAt.toISOString(),
        updatedAt: inquiry.updatedAt.toISOString(),
      }}
    />
  )
}
