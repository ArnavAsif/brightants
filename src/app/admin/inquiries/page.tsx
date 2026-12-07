import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getInquiries } from '@/lib/db'
import InquiriesClient, { type SerializedInquiry } from './InquiriesClient'

export const metadata: Metadata = { title: 'Inquiries' }
export const dynamic = 'force-dynamic'

export default async function InquiriesPage() {
  const inquiries = await getInquiries()

  const serialized: SerializedInquiry[] = inquiries.map((inq) => ({
    ...inq,
    createdAt: inq.createdAt.toISOString(),
    updatedAt: inq.updatedAt.toISOString(),
  }))

  return (
    <Suspense fallback={<div className="h-64 rounded-xl bg-surface animate-pulse" />}>
      <InquiriesClient initialInquiries={serialized} />
    </Suspense>
  )
}
