import type { Metadata } from 'next'
import { getPageContents } from '@/lib/db'
import {
  SERVICES_ACCENT_BLUE,
  SERVICES_ACCENT_RED,
  SERVICES_DEFAULTS,
} from '@/lib/services-content'
import PageCMSEditor, {
  type CmsGroupDef,
  type CmsSectionDef,
} from '@/components/admin/PageCMSEditor'

export const metadata: Metadata = { title: 'Services Page Content' }
export const dynamic = 'force-dynamic'

const ACCENT_OPTIONS = [
  { label: 'Brand Blue (#1A56C8)', value: SERVICES_ACCENT_BLUE },
  { label: 'Brand Red (#E8231A)', value: SERVICES_ACCENT_RED },
]

function buildServiceCardGroup(index: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8): CmsGroupDef {
  const isOptional = index >= 7
  return {
    title: isOptional
      ? `Service ${String(index).padStart(2, '0')} (Optional — leave Name empty to hide)`
      : `Service ${String(index).padStart(2, '0')}`,
    columns: 2,
    fields: [
      {
        key: `services.service${index}_name`,
        label: 'Service Name',
        placeholder: isOptional ? 'Leave empty to hide card' : 'e.g. Web & UI Design',
        defaultValue: SERVICES_DEFAULTS[`services.service${index}_name`],
      },
      {
        key: `services.service${index}_accent`,
        label: 'Card Accent Color',
        type: 'select',
        options: ACCENT_OPTIONS,
        defaultValue: SERVICES_DEFAULTS[`services.service${index}_accent`],
      },
      {
        key: `services.service${index}_description`,
        label: 'Description',
        type: 'textarea',
        rows: 3,
        colSpan: 2,
        placeholder: 'Describe what this service includes...',
        defaultValue: SERVICES_DEFAULTS[`services.service${index}_description`],
      },
      {
        key: `services.service${index}_tags`,
        label: 'Tags / Badges',
        colSpan: 2,
        hint: 'Comma-separated list (e.g. Figma, Responsive, Prototyping, Handoff)',
        placeholder: 'Figma, Responsive, Prototyping, Handoff',
        defaultValue: SERVICES_DEFAULTS[`services.service${index}_tags`],
      },
    ],
  }
}

const SERVICES_SECTIONS: CmsSectionDef[] = [
  {
    id: 'hero',
    title: 'Page Hero',
    description: 'Eyebrow label, gradient hero headline, and subline at the top of /services.',
    groups: [
      {
        columns: 2,
        fields: [
          {
            key: 'hero.label',
            label: 'Eyebrow Label',
            defaultValue: SERVICES_DEFAULTS['hero.label'],
          },
          {
            key: 'hero.headline_highlight',
            label: 'Headline Highlight (Brand Gradient)',
            defaultValue: SERVICES_DEFAULTS['hero.headline_highlight'],
          },
          {
            key: 'hero.headline_line1_rest',
            label: 'Headline Line 1 (Rest — White)',
            defaultValue: SERVICES_DEFAULTS['hero.headline_line1_rest'],
          },
          {
            key: 'hero.headline_line2',
            label: 'Headline Line 2 (White)',
            defaultValue: SERVICES_DEFAULTS['hero.headline_line2'],
          },
          {
            key: 'hero.subline',
            label: 'Subline',
            type: 'textarea',
            rows: 2,
            colSpan: 2,
            defaultValue: SERVICES_DEFAULTS['hero.subline'],
          },
        ],
      },
    ],
  },
  {
    id: 'services',
    title: 'Service Cards',
    description: 'Manage up to 8 service cards (6 active + 2 optional slots). Leave any Service Name blank to hide that card.',
    groups: [
      buildServiceCardGroup(1),
      buildServiceCardGroup(2),
      buildServiceCardGroup(3),
      buildServiceCardGroup(4),
      buildServiceCardGroup(5),
      buildServiceCardGroup(6),
      buildServiceCardGroup(7),
      buildServiceCardGroup(8),
    ],
  },
  {
    id: 'process',
    title: 'Our Process',
    description: 'Section heading and the 3-step agency workflow ("How we work with agencies").',
    groups: [
      {
        title: 'Section Heading',
        columns: 2,
        fields: [
          { key: 'process.label', label: 'Eyebrow Label', defaultValue: SERVICES_DEFAULTS['process.label'] },
          { key: 'process.heading', label: 'Section Heading', defaultValue: SERVICES_DEFAULTS['process.heading'] },
        ],
      },
      {
        title: 'Step 01',
        fields: [
          { key: 'process.step1_title', label: 'Title', defaultValue: SERVICES_DEFAULTS['process.step1_title'] },
          { key: 'process.step1_description', label: 'Description', type: 'textarea', rows: 2, defaultValue: SERVICES_DEFAULTS['process.step1_description'] },
        ],
      },
      {
        title: 'Step 02',
        fields: [
          { key: 'process.step2_title', label: 'Title', defaultValue: SERVICES_DEFAULTS['process.step2_title'] },
          { key: 'process.step2_description', label: 'Description', type: 'textarea', rows: 2, defaultValue: SERVICES_DEFAULTS['process.step2_description'] },
        ],
      },
      {
        title: 'Step 03',
        fields: [
          { key: 'process.step3_title', label: 'Title', defaultValue: SERVICES_DEFAULTS['process.step3_title'] },
          { key: 'process.step3_description', label: 'Description', type: 'textarea', rows: 2, defaultValue: SERVICES_DEFAULTS['process.step3_description'] },
        ],
      },
    ],
  },
  {
    id: 'cta',
    title: 'Bottom CTA',
    description: 'Closing call-to-action banner and buttons at the bottom of /services.',
    groups: [
      {
        columns: 2,
        fields: [
          {
            key: 'cta.heading',
            label: 'Heading',
            colSpan: 2,
            defaultValue: SERVICES_DEFAULTS['cta.heading'],
          },
          {
            key: 'cta.subheading',
            label: 'Subheading',
            type: 'textarea',
            rows: 2,
            colSpan: 2,
            defaultValue: SERVICES_DEFAULTS['cta.subheading'],
          },
          {
            key: 'cta.primary_text',
            label: 'Primary Button Text',
            defaultValue: SERVICES_DEFAULTS['cta.primary_text'],
          },
          {
            key: 'cta.primary_href',
            label: 'Primary Button Link',
            defaultValue: SERVICES_DEFAULTS['cta.primary_href'],
          },
          {
            key: 'cta.secondary_text',
            label: 'Secondary Button Text',
            placeholder: 'Leave blank to hide secondary button',
            defaultValue: SERVICES_DEFAULTS['cta.secondary_text'],
          },
          {
            key: 'cta.secondary_href',
            label: 'Secondary Button Link',
            defaultValue: SERVICES_DEFAULTS['cta.secondary_href'],
          },
        ],
      },
    ],
  },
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
      description="Edit Hero copy, up to 8 Service cards (with tags & accents), 3-step Process, and Bottom CTA for the Services page."
      liveHref="/services"
      sections={SERVICES_SECTIONS}
      initialData={data}
    />
  )
}
