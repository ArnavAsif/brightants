import type { Metadata } from 'next'
import { getPageContents } from '@/lib/db'
import {
  ABOUT_ACCENT_BLUE,
  ABOUT_ACCENT_RED,
  ABOUT_DEFAULTS,
} from '@/lib/about-content'
import PageCMSEditor, {
  type CmsGroupDef,
  type CmsSectionDef,
} from '@/components/admin/PageCMSEditor'

export const metadata: Metadata = { title: 'About Page Content' }
export const dynamic = 'force-dynamic'

const ACCENT_OPTIONS = [
  { label: 'Brand Blue (#1A56C8)', value: ABOUT_ACCENT_BLUE },
  { label: 'Brand Red (#E8231A)', value: ABOUT_ACCENT_RED },
]

function buildTeamMemberGroup(index: 1 | 2 | 3 | 4): CmsGroupDef {
  const isOptional = index === 4
  return {
    title: isOptional
      ? 'Team Member 4 (Optional — leave Name empty to show 3 cards)'
      : `Team Member ${index}`,
    columns: 2,
    fields: [
      {
        key: `team.member${index}_name`,
        label: 'Name',
        placeholder: isOptional ? 'Leave empty to hide 4th card' : 'e.g. Alex M.',
        defaultValue: ABOUT_DEFAULTS[`team.member${index}_name`],
      },
      {
        key: `team.member${index}_role`,
        label: 'Role / Title',
        placeholder: 'e.g. Lead Designer',
        defaultValue: ABOUT_DEFAULTS[`team.member${index}_role`],
      },
      {
        key: `team.member${index}_photo`,
        label: 'Profile Photo',
        type: 'image',
        colSpan: 2,
        hint: 'Upload JPG, PNG, WebP, or GIF (optimized to WebP) or paste an image URL. Recommended 4:3 portrait/headshot.',
        defaultValue: ABOUT_DEFAULTS[`team.member${index}_photo`],
      },
      {
        key: `team.member${index}_linkedin`,
        label: 'LinkedIn URL',
        placeholder: 'https://linkedin.com/in/... (optional)',
        defaultValue: ABOUT_DEFAULTS[`team.member${index}_linkedin`],
      },
      {
        key: `team.member${index}_accent`,
        label: 'Card Accent Color',
        type: 'select',
        options: ACCENT_OPTIONS,
        defaultValue: ABOUT_DEFAULTS[`team.member${index}_accent`],
      },
      {
        key: `team.member${index}_bio`,
        label: 'Short Bio',
        type: 'textarea',
        rows: 3,
        colSpan: 2,
        placeholder: 'Brief summary of experience and specialties...',
        defaultValue: ABOUT_DEFAULTS[`team.member${index}_bio`],
      },
    ],
  }
}

const ABOUT_SECTIONS: CmsSectionDef[] = [
  {
    id: 'hero',
    title: 'Page Hero',
    description: 'Top eyebrow label, two-line gradient headline, and intro paragraph on /about.',
    groups: [
      {
        columns: 2,
        fields: [
          {
            key: 'hero.label',
            label: 'Eyebrow Label',
            defaultValue: ABOUT_DEFAULTS['hero.label'],
          },
          {
            key: 'hero.headline_line1',
            label: 'Headline (Line 1 — White)',
            defaultValue: ABOUT_DEFAULTS['hero.headline_line1'],
          },
          {
            key: 'hero.headline_line2',
            label: 'Headline (Line 2 — Brand Gradient)',
            colSpan: 2,
            defaultValue: ABOUT_DEFAULTS['hero.headline_line2'],
          },
          {
            key: 'hero.subline',
            label: 'Introduction Paragraph',
            type: 'textarea',
            rows: 3,
            colSpan: 2,
            defaultValue: ABOUT_DEFAULTS['hero.subline'],
          },
        ],
      },
    ],
  },
  {
    id: 'mission',
    title: 'Mission & Story',
    description: 'Pull-quote on the left and up to three story paragraphs on the right.',
    groups: [
      {
        fields: [
          {
            key: 'mission.quote',
            label: 'Feature Pull-Quote',
            type: 'textarea',
            rows: 2,
            hint: 'Quotation marks are added automatically on the page.',
            defaultValue: ABOUT_DEFAULTS['mission.quote'],
          },
          {
            key: 'mission.para1',
            label: 'Story Paragraph 1',
            type: 'textarea',
            rows: 3,
            defaultValue: ABOUT_DEFAULTS['mission.para1'],
          },
          {
            key: 'mission.para2',
            label: 'Story Paragraph 2',
            type: 'textarea',
            rows: 3,
            defaultValue: ABOUT_DEFAULTS['mission.para2'],
          },
          {
            key: 'mission.para3',
            label: 'Story Paragraph 3',
            type: 'textarea',
            rows: 3,
            defaultValue: ABOUT_DEFAULTS['mission.para3'],
          },
        ],
      },
    ],
  },
  {
    id: 'stats',
    title: 'Stats Bar',
    description: 'Four key metric highlights shown below the Mission section.',
    groups: [
      {
        title: 'Stat 1 (Blue)',
        columns: 2,
        fields: [
          { key: 'stats.stat1_value', label: 'Value', defaultValue: ABOUT_DEFAULTS['stats.stat1_value'] },
          { key: 'stats.stat1_label', label: 'Label', defaultValue: ABOUT_DEFAULTS['stats.stat1_label'] },
        ],
      },
      {
        title: 'Stat 2 (Red)',
        columns: 2,
        fields: [
          { key: 'stats.stat2_value', label: 'Value', defaultValue: ABOUT_DEFAULTS['stats.stat2_value'] },
          { key: 'stats.stat2_label', label: 'Label', defaultValue: ABOUT_DEFAULTS['stats.stat2_label'] },
        ],
      },
      {
        title: 'Stat 3 (Blue)',
        columns: 2,
        fields: [
          { key: 'stats.stat3_value', label: 'Value', defaultValue: ABOUT_DEFAULTS['stats.stat3_value'] },
          { key: 'stats.stat3_label', label: 'Label', defaultValue: ABOUT_DEFAULTS['stats.stat3_label'] },
        ],
      },
      {
        title: 'Stat 4 (Red)',
        columns: 2,
        fields: [
          { key: 'stats.stat4_value', label: 'Value', defaultValue: ABOUT_DEFAULTS['stats.stat4_value'] },
          { key: 'stats.stat4_label', label: 'Label', defaultValue: ABOUT_DEFAULTS['stats.stat4_label'] },
        ],
      },
    ],
  },
  {
    id: 'team',
    title: 'The Team',
    description: 'Manage section heading and up to 4 team member cards with photos, roles, bios, and LinkedIn links. Leave any member Name empty to hide that card.',
    groups: [
      {
        title: 'Section Heading',
        columns: 2,
        fields: [
          { key: 'team.label', label: 'Eyebrow Label', defaultValue: ABOUT_DEFAULTS['team.label'] },
          { key: 'team.heading', label: 'Section Heading', defaultValue: ABOUT_DEFAULTS['team.heading'] },
        ],
      },
      buildTeamMemberGroup(1),
      buildTeamMemberGroup(2),
      buildTeamMemberGroup(3),
      buildTeamMemberGroup(4),
    ],
  },
  {
    id: 'values',
    title: 'Core Values',
    description: 'Section heading and four operating principle cards ("What we stand for").',
    groups: [
      {
        title: 'Section Heading',
        columns: 2,
        fields: [
          { key: 'values.label', label: 'Eyebrow Label', defaultValue: ABOUT_DEFAULTS['values.label'] },
          { key: 'values.heading', label: 'Section Heading', defaultValue: ABOUT_DEFAULTS['values.heading'] },
        ],
      },
      {
        title: 'Value 01',
        fields: [
          { key: 'values.value1_title', label: 'Title', defaultValue: ABOUT_DEFAULTS['values.value1_title'] },
          { key: 'values.value1_body', label: 'Description', type: 'textarea', rows: 2, defaultValue: ABOUT_DEFAULTS['values.value1_body'] },
        ],
      },
      {
        title: 'Value 02',
        fields: [
          { key: 'values.value2_title', label: 'Title', defaultValue: ABOUT_DEFAULTS['values.value2_title'] },
          { key: 'values.value2_body', label: 'Description', type: 'textarea', rows: 2, defaultValue: ABOUT_DEFAULTS['values.value2_body'] },
        ],
      },
      {
        title: 'Value 03',
        fields: [
          { key: 'values.value3_title', label: 'Title', defaultValue: ABOUT_DEFAULTS['values.value3_title'] },
          { key: 'values.value3_body', label: 'Description', type: 'textarea', rows: 2, defaultValue: ABOUT_DEFAULTS['values.value3_body'] },
        ],
      },
      {
        title: 'Value 04',
        fields: [
          { key: 'values.value4_title', label: 'Title', defaultValue: ABOUT_DEFAULTS['values.value4_title'] },
          { key: 'values.value4_body', label: 'Description', type: 'textarea', rows: 2, defaultValue: ABOUT_DEFAULTS['values.value4_body'] },
        ],
      },
    ],
  },
  {
    id: 'cta',
    title: 'Bottom CTA',
    description: 'Closing call-to-action banner at the bottom of the About page.',
    groups: [
      {
        columns: 2,
        fields: [
          {
            key: 'cta.heading',
            label: 'CTA Heading',
            colSpan: 2,
            defaultValue: ABOUT_DEFAULTS['cta.heading'],
          },
          {
            key: 'cta.button_text',
            label: 'Button Text',
            defaultValue: ABOUT_DEFAULTS['cta.button_text'],
          },
          {
            key: 'cta.button_href',
            label: 'Button Link',
            placeholder: '/contact',
            defaultValue: ABOUT_DEFAULTS['cta.button_href'],
          },
        ],
      },
    ],
  },
]

export default async function AdminAboutPageCMS() {
  const contents = await getPageContents('about')
  const data: Record<string, string> = {}
  for (const entry of contents) {
    data[`${entry.section}.${entry.key}`] = entry.value
  }

  return (
    <PageCMSEditor
      pageKey="about"
      title="About Page Content"
      description="Edit Hero, Mission & Story, Stats, Team member cards (with photos), Core Values, and CTA for the About page."
      liveHref="/about"
      sections={ABOUT_SECTIONS}
      initialData={data}
    />
  )
}
