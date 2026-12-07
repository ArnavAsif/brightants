import type { Metadata } from 'next'
import { getPageContents } from '@/lib/db'
import PageCMSEditor, { type CmsSectionDef } from '@/components/admin/PageCMSEditor'

export const metadata: Metadata = { title: 'Contact Page Content' }
export const dynamic = 'force-dynamic'

const CONTACT_SECTIONS: CmsSectionDef[] = [
  {
    id: 'hero',
    title: 'Page Hero',
    description: 'Introductory headline and message above the contact form.',
    groups: [
      {
        fields: [
          {
            key: 'content.hero_headline',
            label: 'Headline',
            defaultValue: "Let's talk about your project.",
          },
          {
            key: 'content.hero_subline',
            label: 'Subline',
            multiline: true,
            rows: 3,
            defaultValue:
              "Fill in the form and we'll get back to you within 24 hours. No sales call required — just tell us what you need.",
          },
        ],
      },
    ],
  },
  {
    id: 'details',
    title: 'Contact Details',
    description: 'Direct email address and turnaround expectations displayed next to the form.',
    groups: [
      {
        columns: 2,
        fields: [
          {
            key: 'content.contact_email',
            label: 'Contact email',
            defaultValue: 'hello@brightants.com',
          },
          {
            key: 'content.response_time',
            label: 'Response time text',
            defaultValue: 'Within 24 hours',
          },
        ],
      },
    ],
  },
  {
    id: 'faqs',
    title: 'FAQ Items',
    description: 'Five frequently asked questions shown alongside the inquiry form.',
    groups: [
      {
        title: 'FAQ 1',
        fields: [
          { key: 'content.faq1_question', label: 'Question', defaultValue: 'How fast do you turn work around?' },
          {
            key: 'content.faq1_answer',
            label: 'Answer',
            multiline: true,
            rows: 2,
            defaultValue:
              "Our standard turnaround is 24 hours for most design tasks. For larger projects, we agree timelines upfront. We've never missed a committed deadline.",
          },
        ],
      },
      {
        title: 'FAQ 2',
        fields: [
          { key: 'content.faq2_question', label: 'Question', defaultValue: 'Do you work under NDA?' },
          {
            key: 'content.faq2_answer',
            label: 'Answer',
            multiline: true,
            rows: 2,
            defaultValue:
              "Absolutely. We're happy to sign NDAs and work under complete confidentiality. White-label delivery is our default, not an add-on.",
          },
        ],
      },
      {
        title: 'FAQ 3',
        fields: [
          { key: 'content.faq3_question', label: 'Question', defaultValue: 'What does your pricing look like?' },
          {
            key: 'content.faq3_answer',
            label: 'Answer',
            multiline: true,
            rows: 2,
            defaultValue:
              'We offer project-based pricing and monthly retainers. Rates are competitive with mid-market agencies — significantly below top-tier studios with the same quality output.',
          },
        ],
      },
      {
        title: 'FAQ 4',
        fields: [
          { key: 'content.faq4_question', label: 'Question', defaultValue: 'Can you work in our tools?' },
          {
            key: 'content.faq4_answer',
            label: 'Answer',
            multiline: true,
            rows: 2,
            defaultValue:
              'Yes. We work in Figma, Sketch, Adobe XD, Shopify, WordPress, and most project management tools. Just tell us what you use.',
          },
        ],
      },
      {
        title: 'FAQ 5',
        fields: [
          { key: 'content.faq5_question', label: 'Question', defaultValue: 'Do you take on small projects?' },
          {
            key: 'content.faq5_answer',
            label: 'Answer',
            multiline: true,
            rows: 2,
            defaultValue:
              "We're flexible. Whether it's a single landing page or an ongoing monthly retainer, we'll find a model that works for both of us.",
          },
        ],
      },
    ],
  },
]

export default async function AdminContactPageCMS() {
  const contents = await getPageContents('contact')
  const data: Record<string, string> = {}
  for (const entry of contents) {
    data[`${entry.section}.${entry.key}`] = entry.value
  }

  return (
    <PageCMSEditor
      pageKey="contact"
      title="Contact Page Content"
      description="Edit contact details, response time messaging, and FAQs."
      liveHref="/contact"
      sections={CONTACT_SECTIONS}
      initialData={data}
    />
  )
}
