import type { Metadata } from 'next'
import { getPageContents } from '@/lib/db'
import PageCMSEditor, { type CmsSectionDef } from '@/components/admin/PageCMSEditor'

export const metadata: Metadata = { title: 'About Page Content' }
export const dynamic = 'force-dynamic'

const ABOUT_SECTIONS: CmsSectionDef[] = [
  {
    id: 'hero',
    title: 'Page Hero',
    description: 'Opening headline and introduction on the About page.',
    groups: [
      {
        fields: [
          {
            key: 'content.hero_headline',
            label: 'Headline',
            defaultValue: 'The team behind the team.',
          },
          {
            key: 'content.hero_subline',
            label: 'Subline',
            multiline: true,
            rows: 3,
            defaultValue:
              'BrightAnts was built for one reason: agencies and companies needed a design and development partner they could actually trust with their client work.',
          },
        ],
      },
    ],
  },
  {
    id: 'story',
    title: 'Our Story',
    description: 'Three narrative paragraphs explaining why BrightAnts exists.',
    groups: [
      {
        fields: [
          {
            key: 'content.story_para1',
            label: 'Paragraph 1',
            multiline: true,
            rows: 3,
            defaultValue:
              'BrightAnts started when its founders kept seeing the same problem: great agencies turning down work because they were at capacity.',
          },
          {
            key: 'content.story_para2',
            label: 'Paragraph 2',
            multiline: true,
            rows: 3,
            defaultValue:
              "The solution wasn't more freelancers. What agencies needed was a partner — a team that behaved like an extension of their own studio.",
          },
          {
            key: 'content.story_para3',
            label: 'Paragraph 3',
            multiline: true,
            rows: 3,
            defaultValue:
              "That's BrightAnts. We're a small team of expert designers and developers who've spent years inside agencies and startups.",
          },
        ],
      },
    ],
  },
  {
    id: 'values',
    title: 'Core Values',
    description: 'Four operating principles that define how BrightAnts works.',
    groups: [
      {
        title: 'Value 1',
        fields: [
          { key: 'content.value1_title', label: 'Title', defaultValue: 'Quality without compromise' },
          {
            key: 'content.value1_body',
            label: 'Body',
            multiline: true,
            rows: 2,
            defaultValue:
              "We don't do good enough. Every piece of work we deliver is something we'd be proud to put our name on.",
          },
        ],
      },
      {
        title: 'Value 2',
        fields: [
          { key: 'content.value2_title', label: 'Title', defaultValue: 'Radical transparency' },
          {
            key: 'content.value2_body',
            label: 'Body',
            multiline: true,
            rows: 2,
            defaultValue:
              "If a brief is unclear, we say so. If a timeline is unrealistic, we'll flag it. We treat clients as partners, not transactions.",
          },
        ],
      },
      {
        title: 'Value 3',
        fields: [
          { key: 'content.value3_title', label: 'Title', defaultValue: 'Speed as a feature' },
          {
            key: 'content.value3_body',
            label: 'Body',
            multiline: true,
            rows: 2,
            defaultValue:
              'Fast turnaround isn\'t a sales promise — it\'s a structural decision. We built our team and processes specifically so that "24 hours" is normal.',
          },
        ],
      },
      {
        title: 'Value 4',
        fields: [
          { key: 'content.value4_title', label: 'Title', defaultValue: 'Invisible by design' },
          {
            key: 'content.value4_body',
            label: 'Body',
            multiline: true,
            rows: 2,
            defaultValue:
              'The best overflow partner is one nobody knows about. We integrate seamlessly, adopt your process, and let your agency get all the credit.',
          },
        ],
      },
    ],
  },
  {
    id: 'notat',
    title: "What We're Not",
    description: 'Clear positioning contrasts setting expectations with prospective partners.',
    groups: [
      {
        title: 'Item 1',
        fields: [
          { key: 'content.notat1_title', label: 'Title', defaultValue: 'A cheap outsourcing firm' },
          {
            key: 'content.notat1_body',
            label: 'Body',
            multiline: true,
            rows: 2,
            defaultValue:
              "We're not competing on price. We compete on quality, speed, and trust. Our rates are fair — not rock bottom.",
          },
        ],
      },
      {
        title: 'Item 2',
        fields: [
          { key: 'content.notat2_title', label: 'Title', defaultValue: 'A generalist marketplace' },
          {
            key: 'content.notat2_body',
            label: 'Body',
            multiline: true,
            rows: 2,
            defaultValue:
              "We don't take on everything. We specialise in design and development for agencies, and we're genuinely excellent at it.",
          },
        ],
      },
      {
        title: 'Item 3',
        fields: [
          { key: 'content.notat3_title', label: 'Title', defaultValue: 'A short-term vendor' },
          {
            key: 'content.notat3_body',
            label: 'Body',
            multiline: true,
            rows: 2,
            defaultValue:
              'We build long-term partnerships. The agencies that work best with us treat us like a studio extension, and we show up accordingly.',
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
      description="Edit the story, values, and positioning copy for the About page."
      liveHref="/about"
      sections={ABOUT_SECTIONS}
      initialData={data}
    />
  )
}
