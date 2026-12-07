import type { Metadata } from 'next'
import { getPageContents } from '@/lib/db'
import PageCMSEditor, { type CmsSectionDef } from '@/components/admin/PageCMSEditor'

export const metadata: Metadata = { title: 'Homepage Content' }
export const dynamic = 'force-dynamic'

const HOME_SECTIONS: CmsSectionDef[] = [
  {
    id: 'hero',
    title: 'Hero',
    description: 'Primary headline, subline, key metrics, and CTA buttons above the fold.',
    groups: [
      {
        fields: [
          { key: 'hero.label', label: 'Eyebrow label' },
          { key: 'hero.headline_line1', label: 'Headline line 1' },
          { key: 'hero.headline_line2', label: 'Headline line 2' },
          { key: 'hero.subline', label: 'Subline', multiline: true, rows: 3 },
        ],
      },
      {
        title: 'Key Stats',
        columns: 3,
        fields: [
          { key: 'hero.stat1_value', label: 'Stat 1 value' },
          { key: 'hero.stat2_value', label: 'Stat 2 value' },
          { key: 'hero.stat3_value', label: 'Stat 3 value' },
          { key: 'hero.stat1_label', label: 'Stat 1 label' },
          { key: 'hero.stat2_label', label: 'Stat 2 label' },
          { key: 'hero.stat3_label', label: 'Stat 3 label' },
        ],
      },
      {
        title: 'Hero Buttons',
        columns: 2,
        fields: [
          { key: 'hero.cta1_text', label: 'Primary CTA text' },
          { key: 'hero.cta2_text', label: 'Secondary CTA text' },
        ],
      },
    ],
  },
  {
    id: 'services',
    title: 'Services Intro',
    description: 'Header copy introducing the services section on the homepage.',
    groups: [
      {
        fields: [
          { key: 'services.label', label: 'Section label' },
          { key: 'services.heading', label: 'Heading' },
          { key: 'services.subheading', label: 'Subheading', multiline: true },
        ],
      },
    ],
  },
  {
    id: 'whyus',
    title: 'Why Us',
    description: 'Six core differentiators explaining why agencies partner with BrightAnts.',
    groups: [
      {
        fields: [
          { key: 'whyus.label', label: 'Section label' },
          { key: 'whyus.heading', label: 'Heading' },
          { key: 'whyus.subheading', label: 'Subheading', multiline: true },
        ],
      },
      ...[1, 2, 3, 4, 5, 6].map((n) => ({
        title: `Reason ${n}`,
        fields: [
          { key: `whyus.reason${n}_title`, label: 'Title' },
          { key: `whyus.reason${n}_body`, label: 'Body', multiline: true, rows: 2 },
        ],
      })),
    ],
  },
  {
    id: 'process',
    title: 'Process',
    description: 'Four-step workflow showing how projects move from brief to delivery.',
    groups: [
      {
        fields: [
          { key: 'process.label', label: 'Section label' },
          { key: 'process.heading', label: 'Heading' },
        ],
      },
      ...[1, 2, 3, 4].map((n) => ({
        title: `Step ${n}`,
        fields: [
          { key: `process.step${n}_title`, label: 'Title' },
          { key: `process.step${n}_body`, label: 'Description', multiline: true, rows: 2 },
        ],
      })),
    ],
  },
  {
    id: 'testimonials',
    title: 'Testimonials',
    description: 'Client quotes and attribution displayed in the social proof section.',
    groups: [
      {
        fields: [{ key: 'testimonials.label', label: 'Section label' }],
      },
      ...[1, 2, 3, 4].map((n) => ({
        title: `Testimonial ${n}`,
        fields: [
          { key: `testimonials.testimonial${n}_quote`, label: 'Quote', multiline: true, rows: 3 },
          { key: `testimonials.testimonial${n}_author`, label: 'Author name' },
          { key: `testimonials.testimonial${n}_role`, label: 'Author role' },
          { key: `testimonials.testimonial${n}_company`, label: 'Company' },
        ],
      })),
    ],
  },
  {
    id: 'availability',
    title: 'Availability',
    description: 'Always-on turnaround callout and featured client pull quote.',
    groups: [
      {
        fields: [
          { key: 'availability.label', label: 'Section label' },
          { key: 'availability.heading', label: 'Heading' },
          { key: 'availability.pull_quote', label: 'Pull quote', multiline: true, rows: 2 },
          { key: 'availability.pull_quote_attr', label: 'Quote attribution' },
        ],
      },
    ],
  },
  {
    id: 'cta',
    title: 'Final CTA',
    description: 'Closing conversion band and trust guarantees at the bottom of the homepage.',
    groups: [
      {
        fields: [
          { key: 'cta.label', label: 'Section label' },
          { key: 'cta.heading', label: 'Heading' },
          { key: 'cta.subheading', label: 'Subheading', multiline: true, rows: 2 },
        ],
      },
      {
        title: 'Trust Guarantees',
        fields: [
          { key: 'cta.guarantee1', label: 'Guarantee 1' },
          { key: 'cta.guarantee2', label: 'Guarantee 2' },
          { key: 'cta.guarantee3', label: 'Guarantee 3' },
        ],
      },
    ],
  },
]

export default async function AdminHomePageCMS() {
  const contents = await getPageContents('home')
  const data: Record<string, string> = {}
  for (const entry of contents) {
    data[`${entry.section}.${entry.key}`] = entry.value
  }

  return (
    <PageCMSEditor
      pageKey="home"
      title="Homepage Content"
      description="Edit every homepage section without scrolling through a single giant form."
      liveHref="/"
      sections={HOME_SECTIONS}
      initialData={data}
    />
  )
}
