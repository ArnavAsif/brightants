import type { Metadata } from 'next'
import { getPageContents } from '@/lib/db'
import PageCMSEditor, { type CmsSectionDef } from '@/components/admin/PageCMSEditor'

export const metadata: Metadata = { title: 'Services Page Content' }
export const dynamic = 'force-dynamic'

const SERVICES_LIST = [
  { key: 'web_design', name: 'Web Design' },
  { key: 'ux_design', name: 'UX Design' },
  { key: 'cro_design', name: 'CRO Test Design' },
  { key: 'shopify', name: 'Shopify Development' },
  { key: 'wordpress', name: 'WordPress Development' },
  { key: 'design_systems', name: 'Design Systems' },
  { key: 'saas', name: 'SaaS Product Design' },
  { key: 'landing', name: 'Landing Page Design' },
]

const SERVICES_SECTIONS: CmsSectionDef[] = [
  {
    id: 'hero',
    title: 'Page Hero',
    description: 'Main headline and subline displayed at the top of the Services page.',
    groups: [
      {
        fields: [
          {
            key: 'hero.hero_headline',
            label: 'Headline',
            multiline: true,
            rows: 2,
            defaultValue: 'Design & Development.\nBuilt for agencies.',
          },
          {
            key: 'hero.hero_subline',
            label: 'Subline',
            multiline: true,
            rows: 2,
            defaultValue:
              'We cover every discipline your team needs — delivered at the quality and speed agencies depend on.',
          },
        ],
      },
    ],
  },
  ...SERVICES_LIST.map((svc): CmsSectionDef => ({
    id: svc.key,
    title: svc.name,
    description: `Copy and deliverable bullets for ${svc.name}.`,
    groups: [
      {
        fields: [
          {
            key: `hero.${svc.key}_name`,
            label: 'Service name',
            defaultValue: svc.name,
          },
          {
            key: `hero.${svc.key}_description`,
            label: 'Description',
            multiline: true,
            rows: 4,
            placeholder: "What this service includes and who it's for...",
          },
          {
            key: `hero.${svc.key}_deliverables`,
            label: 'Deliverables (one per line)',
            multiline: true,
            rows: 4,
            placeholder: 'Figma design files\nDesign documentation\nDeveloper handoff notes',
          },
        ],
      },
    ],
  })),
]

export default async function AdminServicesPageCMS() {
  const contents = await getPageContents('services')
  const data: Record<string, string> = {}
  for (const entry of contents) {
    data[`${entry.section}.${entry.key}`] = entry.value
  }

  return (
    <PageCMSEditor
      pageKey="services"
      title="Services Page Content"
      description="Edit the hero introduction and individual service offerings."
      liveHref="/services"
      sections={SERVICES_SECTIONS}
      initialData={data}
    />
  )
}
