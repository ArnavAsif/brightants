'use client'

import { useEffect, useState } from 'react'
import ServicePill from '@/components/services/ServicePill'
import { cmsField } from '@/lib/cms-attrs'
import { parsePillsList } from '@/lib/cms-structured'
import type { AllowedCmsPage } from '@/lib/admin-api'

interface ServicePillsListProps {
  pageId: AllowedCmsPage
  sectionId: string
  fieldKey: string
  label: string
  initialPills: string[]
  accent: 'blue' | 'red'
  className?: string
}

export default function ServicePillsList({
  pageId,
  sectionId,
  fieldKey,
  label,
  initialPills,
  accent,
  className = '',
}: ServicePillsListProps) {
  const [liveRaw, setLiveRaw] = useState<string | null>(null)
  const fullKey = `${sectionId}.${fieldKey}`

  useEffect(() => {
    const onLiveField = (e: Event) => {
      const detail = (
        e as CustomEvent<{ page?: string; field?: string; value?: string }>
      ).detail
      if (
        !detail ||
        detail.page !== pageId ||
        detail.field !== fullKey ||
        typeof detail.value !== 'string'
      ) {
        return
      }
      setLiveRaw(detail.value)
    }
    window.addEventListener('cms-live-field', onLiveField)
    return () => window.removeEventListener('cms-live-field', onLiveField)
  }, [pageId, fullKey])

  const pills = liveRaw !== null ? parsePillsList(liveRaw, initialPills) : initialPills

  return (
    <div
      className={pills.length > 0 ? className : ''}
      {...cmsField(pageId, sectionId, fieldKey, 'pills_list', label)}
    >
      {pills.map((item, idx) => (
        <ServicePill key={`${idx}-${item}`} label={item} accent={accent} />
      ))}
    </div>
  )
}
