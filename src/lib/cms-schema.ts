import { SERVICES_LIST, NEED_HELP_CTA } from '@/lib/services-data'
import { ABOUT_DEFAULTS } from '@/lib/about-content'
import type { AllowedCmsPage } from '@/lib/admin-api'
import {
  DEFAULT_PLAN_FEATURES,
  DEFAULT_TESTIMONIALS,
} from '@/lib/cms-structured'

type ServiceItem = (typeof SERVICES_LIST)[number]

export type CmsFieldType =
  | 'text'
  | 'textarea'
  | 'image'
  | 'pricing_features'
  | 'testimonials_list'
  | 'pills_list'

export interface CmsFieldDefinition {
  /** Key stored in DB as `${sectionId}.${key}` (e.g. "headline_line1") */
  key: string
  label: string
  type: CmsFieldType
  defaultValue: string
  placeholder?: string
  helper?: string
}

export interface CmsSectionDefinition {
  id: string
  name: string
  description: string
  reorderable: boolean
  hideable: boolean
  deletable: boolean
  fields: CmsFieldDefinition[]
}

export interface CmsPageDefinition {
  id: AllowedCmsPage
  name: string
  description: string
  publicPath: string
  group: 'main' | 'services' | 'global'
  sections: CmsSectionDefinition[]
}

function buildServiceDetailPage(svc: ServiceItem): CmsPageDefinition {
  const pageId = `service-${svc.slug}` as AllowedCmsPage

  const toolFields: CmsFieldDefinition[] = [
    { key: 'eyebrow', label: 'Section Eyebrow', type: 'text', defaultValue: 'Our stack' },
    { key: 'heading', label: 'Section Heading', type: 'text', defaultValue: 'Tools We Use' },
    {
      key: 'description',
      label: 'Section Description',
      type: 'textarea',
      defaultValue:
        'From pixel-perfect design to production-ready execution — we work fluently across the industry-standard tools powering this service.',
    },
  ]
  svc.tools.forEach((tool, idx) => {
    const n = idx + 1
    toolFields.push(
      {
        key: `tool${n}_label`,
        label: `Tool ${n} Name`,
        type: 'text',
        defaultValue: tool.labelLines.join(' '),
      },
      {
        key: `tool${n}_category`,
        label: `Tool ${n} Category`,
        type: 'text',
        defaultValue: tool.category,
      },
      {
        key: `tool${n}_icon`,
        label: `Tool ${n} Icon`,
        type: 'image',
        defaultValue: tool.icon,
      }
    )
  })

  const faqFields: CmsFieldDefinition[] = [
    {
      key: 'eyebrow',
      label: 'FAQ Eyebrow',
      type: 'text',
      defaultValue: 'FAQ',
    },
    {
      key: 'heading',
      label: 'FAQ Heading',
      type: 'text',
      defaultValue: `${svc.title} FAQs`,
    },
  ]
  svc.faqs.forEach((faq, idx) => {
    const n = idx + 1
    faqFields.push(
      {
        key: `faq${n}_q`,
        label: `Question ${n}`,
        type: 'text',
        defaultValue: faq.question,
      },
      {
        key: `faq${n}_a`,
        label: `Answer ${n}`,
        type: 'textarea',
        defaultValue: faq.answer,
      }
    )
  })

  return {
    id: pageId,
    name: `${svc.title} (Service)`,
    description: `Dedicated service page for ${svc.title}.`,
    publicPath: `/services/${svc.slug}`,
    group: 'services',
    sections: [
      {
        id: 'hero',
        name: 'Service Hero',
        description: 'Main title, overview paragraphs, illustration, and CTA buttons.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'title', label: 'Service Title', type: 'text', defaultValue: svc.title },
          {
            key: 'paragraph1',
            label: 'Paragraph 1',
            type: 'textarea',
            defaultValue: svc.detailParagraphs[0] ?? '',
          },
          {
            key: 'paragraph2',
            label: 'Paragraph 2',
            type: 'textarea',
            defaultValue: svc.detailParagraphs[1] ?? '',
          },
          {
            key: 'illustration',
            label: 'Service Illustration',
            type: 'image',
            defaultValue: svc.illustration,
          },
          {
            key: 'pills',
            label: 'Deliverable Pills',
            type: 'pills_list',
            defaultValue: JSON.stringify(svc.deliverables),
          },
          {
            key: 'cta_primary',
            label: 'Primary Button Label',
            type: 'text',
            defaultValue: 'Get a Quote →',
          },
          {
            key: 'cta_secondary',
            label: 'Back Button Label',
            type: 'text',
            defaultValue: '← All Services',
          },
        ],
      },
      {
        id: 'see_our_works',
        name: 'See Our Works',
        description: 'Portfolio marquee pulled from your published portfolio items.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Section Eyebrow', type: 'text', defaultValue: 'Featured portfolio' },
          { key: 'heading', label: 'Section Heading', type: 'text', defaultValue: 'See Our Works' },
          { key: 'cta_text', label: 'View All Link Label', type: 'text', defaultValue: 'View all work →' },
        ],
      },
      {
        id: 'tools',
        name: 'Tools We Use',
        description: 'Design and development tools showcased for this service.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: toolFields,
      },
      {
        id: 'faq',
        name: 'Service FAQs',
        description: 'Expandable frequently asked questions accordion.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: faqFields,
      },
      {
        id: 'need_help',
        name: 'Need Some Help CTA',
        description: 'Collaboration call-to-action card.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: "Let's collaborate" },
          { key: 'heading', label: 'Heading', type: 'text', defaultValue: NEED_HELP_CTA.heading },
          {
            key: 'paragraph1',
            label: 'Paragraph 1',
            type: 'textarea',
            defaultValue: NEED_HELP_CTA.paragraphs[0],
          },
          {
            key: 'paragraph2',
            label: 'Paragraph 2',
            type: 'textarea',
            defaultValue: NEED_HELP_CTA.paragraphs[1],
          },
          { key: 'cta_primary', label: 'Primary Button', type: 'text', defaultValue: 'Get a Quote →' },
          { key: 'cta_secondary', label: 'Secondary Button', type: 'text', defaultValue: 'View Our Work' },
        ],
      },
      {
        id: 'other_services',
        name: 'Other Services',
        description: 'Cross-links to the remaining BrightAnts services.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'Keep exploring' },
          { key: 'heading', label: 'Heading', type: 'text', defaultValue: 'Other Services' },
          { key: 'cta_text', label: 'Link Label', type: 'text', defaultValue: 'View all services →' },
        ],
      },
    ],
  }
}

export const CMS_PAGES: CmsPageDefinition[] = [
  /* ── 1. HOME ──────────────────────────────────────────────────────── */
  {
    id: 'home',
    name: 'Homepage',
    description: 'Main landing page with hero, portfolio, services, process, testimonials, and quick contact.',
    publicPath: '/',
    group: 'main',
    sections: [
      {
        id: 'hero',
        name: 'Hero Banner',
        description: 'Headline, subline, CTAs, mascot illustration, stats bar, and marquee.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'pill', label: 'Top Badge Text', type: 'text', defaultValue: 'The team that you can rely on' },
          { key: 'headline_line1', label: 'Headline — Line 1', type: 'text', defaultValue: 'Expert work.' },
          { key: 'headline_line2', label: 'Headline — Line 2 (Gradient)', type: 'text', defaultValue: 'Shipped fast.' },
          {
            key: 'subline',
            label: 'Subline Paragraph',
            type: 'textarea',
            defaultValue:
              'Expert design & development overflow for agencies and product teams. Delivered in 24 hours. White-labelled. No fluff.',
          },
          { key: 'cta1_text', label: 'Primary CTA Label', type: 'text', defaultValue: 'Start a project →' },
          { key: 'cta2_text', label: 'Secondary CTA Label', type: 'text', defaultValue: 'View our work' },
          {
            key: 'mascot_image',
            label: 'Hero Mascot Image',
            type: 'image',
            defaultValue: 'https://brightants.com/assets/hero-ant-CJ4ECHM-.png',
          },
          { key: 'stat1_value', label: 'Stat 1 — Value', type: 'text', defaultValue: '24h' },
          { key: 'stat1_label', label: 'Stat 1 — Label', type: 'text', defaultValue: 'Delivery' },
          { key: 'stat2_value', label: 'Stat 2 — Value', type: 'text', defaultValue: '100%' },
          { key: 'stat2_label', label: 'Stat 2 — Label', type: 'text', defaultValue: 'Expert team' },
          { key: 'stat3_value', label: 'Stat 3 — Value', type: 'text', defaultValue: '50+' },
          { key: 'stat3_label', label: 'Stat 3 — Label', type: 'text', defaultValue: 'Projects' },
          { key: 'stat4_value', label: 'Stat 4 — Value', type: 'text', defaultValue: '98%' },
          { key: 'stat4_label', label: 'Stat 4 — Label', type: 'text', defaultValue: 'Retention' },
        ],
      },
      {
        id: 'portfolio',
        name: 'Selected Work',
        description: 'Featured portfolio showcase pulled from your Portfolio database.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Section Eyebrow', type: 'text', defaultValue: 'Selected work' },
          { key: 'heading', label: 'Section Heading', type: 'text', defaultValue: 'Crafted with intention.' },
          { key: 'cta_text', label: 'View All Link Label', type: 'text', defaultValue: 'View all work →' },
        ],
      },
      {
        id: 'services',
        name: 'Services Overview',
        description: '6-card grid highlighting core agency services.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Section Eyebrow', type: 'text', defaultValue: 'What we do' },
          { key: 'heading_prefix', label: 'Heading — Main Text', type: 'text', defaultValue: 'Every service your agency needs.' },
          { key: 'heading_accent', label: 'Heading — Gradient Word', type: 'text', defaultValue: 'Delivered.' },
          {
            key: 'description',
            label: 'Intro Description',
            type: 'textarea',
            defaultValue:
              'Expert-level execution across every discipline — consistent quality, fast delivery, and results your clients will love.',
          },
          { key: 's1_title', label: 'Service 01 — Title', type: 'text', defaultValue: 'Web & UI Design' },
          {
            key: 's1_desc',
            label: 'Service 01 — Description',
            type: 'textarea',
            defaultValue: 'Pixel-perfect interfaces for websites, landing pages, and SaaS products. Figma-first, dev-ready.',
          },
          { key: 's2_title', label: 'Service 02 — Title', type: 'text', defaultValue: 'Shopify Development' },
          {
            key: 's2_desc',
            label: 'Service 02 — Description',
            type: 'textarea',
            defaultValue: 'Custom Shopify themes, headless builds, and conversion-optimised storefronts that perform.',
          },
          { key: 's3_title', label: 'Service 03 — Title', type: 'text', defaultValue: 'CRO Test Design' },
          {
            key: 's3_desc',
            label: 'Service 03 — Description',
            type: 'textarea',
            defaultValue: 'A/B test variations, experiment UI, and hypothesis-driven design to lift your conversion rates.',
          },
          { key: 's4_title', label: 'Service 04 — Title', type: 'text', defaultValue: 'WordPress Development' },
          {
            key: 's4_desc',
            label: 'Service 04 — Description',
            type: 'textarea',
            defaultValue: 'Bespoke WordPress builds, Elementor/block-editor work, and plugin integrations.',
          },
          { key: 's5_title', label: 'Service 05 — Title', type: 'text', defaultValue: 'Design Systems' },
          {
            key: 's5_desc',
            label: 'Service 05 — Description',
            type: 'textarea',
            defaultValue: 'Scalable component libraries and design tokens your whole team can build from.',
          },
          { key: 's6_title', label: 'Service 06 — Title', type: 'text', defaultValue: 'Ongoing Retainers' },
          {
            key: 's6_desc',
            label: 'Service 06 — Description',
            type: 'textarea',
            defaultValue: 'A dedicated expert team on tap — monthly hours, no hiring, no training, just output.',
          },
          { key: 'cta_text', label: 'Bottom Button Label', type: 'text', defaultValue: 'See all services →' },
        ],
      },
      {
        id: 'whyus',
        name: 'Why BrightAnts',
        description: 'Sticky intro with 6 value proposition cards.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Section Eyebrow', type: 'text', defaultValue: 'Why BrightAnts' },
          { key: 'heading_line1', label: 'Heading — Line 1', type: 'text', defaultValue: 'The agency' },
          { key: 'heading_line2', label: 'Heading — Line 2 (Gradient)', type: 'text', defaultValue: 'behind agencies.' },
          {
            key: 'subheading',
            label: 'Subheading',
            type: 'textarea',
            defaultValue:
              "We understand exactly what agencies need — because we've built for the world's best. Reliable, quiet, and exceptional.",
          },
          { key: 'r1_title', label: 'Reason 01 — Title', type: 'text', defaultValue: 'Expert-level team' },
          {
            key: 'r1_body',
            label: 'Reason 01 — Body',
            type: 'textarea',
            defaultValue:
              'Every project is handled by experienced designers and developers — agency-tested, self-directed, and ready to deliver from day one.',
          },
          { key: 'r2_title', label: 'Reason 02 — Title', type: 'text', defaultValue: '24h turnaround' },
          {
            key: 'r2_body',
            label: 'Reason 02 — Body',
            type: 'textarea',
            defaultValue: 'Most tasks delivered same or next business day. We work to your deadlines, not ours.',
          },
          { key: 'r3_title', label: 'Reason 03 — Title', type: 'text', defaultValue: 'White-label delivery' },
          {
            key: 'r3_body',
            label: 'Reason 03 — Body',
            type: 'textarea',
            defaultValue: "Your brand, your credit. We work invisibly behind your agency — clients never know we're involved.",
          },
          { key: 'r4_title', label: 'Reason 04 — Title', type: 'text', defaultValue: 'Fixed, clear pricing' },
          {
            key: 'r4_body',
            label: 'Reason 04 — Body',
            type: 'textarea',
            defaultValue: 'Project-based or retainer. No surprise invoices, no scope creep, no awkward calls.',
          },
          { key: 'r5_title', label: 'Reason 05 — Title', type: 'text', defaultValue: 'Unlimited revisions' },
          {
            key: 'r5_body',
            label: 'Reason 05 — Body',
            type: 'textarea',
            defaultValue: "We iterate until it's right. Your satisfaction is the only milestone that matters.",
          },
          { key: 'r6_title', label: 'Reason 06 — Title', type: 'text', defaultValue: 'Scale up or down' },
          {
            key: 'r6_body',
            label: 'Reason 06 — Body',
            type: 'textarea',
            defaultValue: 'Ramp from a single task to a full team overflow model in days — not months.',
          },
        ],
      },
      {
        id: 'process',
        name: 'How It Works',
        description: '4-step workflow from brief to delivery.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Section Eyebrow', type: 'text', defaultValue: 'How it works' },
          { key: 'heading_prefix', label: 'Heading — Start', type: 'text', defaultValue: 'From brief to' },
          { key: 'heading_accent', label: 'Heading — Gradient Word', type: 'text', defaultValue: 'delivered' },
          { key: 'heading_suffix', label: 'Heading — End', type: 'text', defaultValue: 'in 24h.' },
          { key: 'step1_title', label: 'Step 01 — Title', type: 'text', defaultValue: 'Brief us' },
          {
            key: 'step1_body',
            label: 'Step 01 — Body',
            type: 'textarea',
            defaultValue:
              'Drop us a message or fill the contact form. Tell us what you need, your deadline, and any references. No lengthy discovery calls needed.',
          },
          { key: 'step2_title', label: 'Step 02 — Title', type: 'text', defaultValue: 'We scope & confirm' },
          {
            key: 'step2_body',
            label: 'Step 02 — Body',
            type: 'textarea',
            defaultValue:
              "instantly we confirm the brief, agree on timeline and pricing, and you're assigned a dedicated expert.",
          },
          { key: 'step3_title', label: 'Step 03 — Title', type: 'text', defaultValue: 'We deliver' },
          {
            key: 'step3_body',
            label: 'Step 03 — Body',
            type: 'textarea',
            defaultValue:
              'Your work lands in your inbox — usually instantly. Figma files, dev-ready code, or whatever format you need.',
          },
          { key: 'step4_title', label: 'Step 04 — Title', type: 'text', defaultValue: 'Refine & repeat' },
          {
            key: 'step4_body',
            label: 'Step 04 — Body',
            type: 'textarea',
            defaultValue:
              "Unlimited revisions until it's perfect. Then we're ready for your next task — many clients work with us every week.",
          },
        ],
      },
      {
        id: 'testimonials',
        name: 'Client Testimonials',
        description: 'Add, edit, reorder, or delete client testimonials and upload author photos.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Section Eyebrow', type: 'text', defaultValue: 'Client feedback' },
          { key: 'heading_prefix', label: 'Heading — Main', type: 'text', defaultValue: 'What our clients' },
          { key: 'heading_accent', label: 'Heading — Gradient Word', type: 'text', defaultValue: 'say.' },
          {
            key: 'items',
            label: 'Testimonials List (Add, Edit, Delete & Author Photos)',
            type: 'testimonials_list',
            defaultValue: JSON.stringify(DEFAULT_TESTIMONIALS),
          },
        ],
      },
      {
        id: 'trusted_partners',
        name: 'Tools We Master',
        description: '12-tool stack showcase grid.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Section Eyebrow', type: 'text', defaultValue: 'Our trusted partners' },
          { key: 'heading_prefix', label: 'Heading — Main', type: 'text', defaultValue: 'The tools we' },
          { key: 'heading_accent', label: 'Heading — Gradient Word', type: 'text', defaultValue: 'master.' },
          {
            key: 'description',
            label: 'Section Description',
            type: 'textarea',
            defaultValue:
              'From pixel-perfect design to production-ready code — we work fluently across the tools your team already uses.',
          },
        ],
      },
      {
        id: 'availability',
        name: 'Availability & Quick Contact',
        description: 'Live availability status, highlight badges, and quick project brief form.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'status', label: 'Status Label', type: 'text', defaultValue: 'Available now' },
          { key: 'heading_prefix', label: 'Heading — Start', type: 'text', defaultValue: 'Ready to start' },
          { key: 'heading_accent', label: 'Heading — Gradient Part', type: 'text', defaultValue: 'this week.' },
          {
            key: 'lead',
            label: 'Lead Paragraph',
            type: 'textarea',
            defaultValue: "We keep capacity open for new briefs. Fill the form — you'll hear from us in minutes.",
          },
          { key: 'badge1_title', label: 'Badge 1 — Title', type: 'text', defaultValue: 'Instant response' },
          { key: 'badge1_desc', label: 'Badge 1 — Subtitle', type: 'text', defaultValue: 'Reply in minutes, not days' },
          { key: 'badge2_title', label: 'Badge 2 — Title', type: 'text', defaultValue: 'NDA on request' },
          { key: 'badge2_desc', label: 'Badge 2 — Subtitle', type: 'text', defaultValue: 'Complete confidentiality' },
          { key: 'badge3_title', label: 'Badge 3 — Title', type: 'text', defaultValue: 'All time zones' },
          { key: 'badge3_desc', label: 'Badge 3 — Subtitle', type: 'text', defaultValue: 'Remote-first, globally' },
          { key: 'badge4_title', label: 'Badge 4 — Title', type: 'text', defaultValue: '100% Expert team' },
          { key: 'badge4_desc', label: 'Badge 4 — Subtitle', type: 'text', defaultValue: 'Expert-level talent, always' },
          { key: 'form_heading', label: 'Form Heading', type: 'text', defaultValue: 'Tell us about your project' },
          { key: 'form_subline', label: 'Form Subtitle', type: 'text', defaultValue: 'No commitment. No sales call. Instant reply.' },
          { key: 'form_button', label: 'Submit Button Label', type: 'text', defaultValue: 'Send message →' },
          { key: 'form_note', label: 'Form Footer Note', type: 'text', defaultValue: 'Instant response · No commitment required' },
        ],
      },
      {
        id: 'cta',
        name: 'Commitments & CTA',
        description: 'Six expandable commitment cards and bottom call-to-action buttons.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Section Eyebrow', type: 'text', defaultValue: 'Our commitments' },
          { key: 'heading_prefix', label: 'Heading — Main', type: 'text', defaultValue: 'Every project.' },
          { key: 'heading_accent', label: 'Heading — Gradient Part', type: 'text', defaultValue: 'Every time.' },
          {
            key: 'lead',
            label: 'Lead Paragraph',
            type: 'textarea',
            defaultValue: 'Six non-negotiables we bring to every single brief. Tap any card to read more.',
          },
          { key: 'p1_title', label: 'Commitment 01 — Title', type: 'text', defaultValue: 'Expert team. Always.' },
          { key: 'p1_short', label: 'Commitment 01 — Tagline', type: 'text', defaultValue: 'Expert talent, always.' },
          {
            key: 'p1_body',
            label: 'Commitment 01 — Expanded Body',
            type: 'textarea',
            defaultValue:
              'Every brief is handled by a designer or developer with 5+ years of hands-on agency experience — self-directed, delivery-focused, and quality-obsessed from day one.',
          },
          { key: 'p2_title', label: 'Commitment 02 — Title', type: 'text', defaultValue: '24-hour delivery.' },
          { key: 'p2_short', label: 'Commitment 02 — Tagline', type: 'text', defaultValue: 'Most tasks. Next day.' },
          {
            key: 'p2_body',
            label: 'Commitment 02 — Expanded Body',
            type: 'textarea',
            defaultValue:
              "We've built our process around speed without compromise. Brief us today, receive polished, production-ready work by tomorrow morning.",
          },
          { key: 'p3_title', label: 'Commitment 03 — Title', type: 'text', defaultValue: 'Unlimited revisions.' },
          { key: 'p3_short', label: 'Commitment 03 — Tagline', type: 'text', defaultValue: "Until it's perfect." },
          {
            key: 'p3_body',
            label: 'Commitment 03 — Expanded Body',
            type: 'textarea',
            defaultValue:
              "We don't count revision rounds. We iterate until the work is exactly right — because your client's satisfaction is the only milestone that counts.",
          },
          { key: 'p4_title', label: 'Commitment 04 — Title', type: 'text', defaultValue: 'White-label always.' },
          { key: 'p4_short', label: 'Commitment 04 — Tagline', type: 'text', defaultValue: 'Your brand, your credit.' },
          {
            key: 'p4_body',
            label: 'Commitment 04 — Expanded Body',
            type: 'textarea',
            defaultValue:
              'We operate as a silent extension of your team. No BrightAnts branding, no watermarks, no paper trail — your clients see only your agency name.',
          },
          { key: 'p5_title', label: 'Commitment 05 — Title', type: 'text', defaultValue: 'NDA on request.' },
          { key: 'p5_short', label: 'Commitment 05 — Tagline', type: 'text', defaultValue: 'Complete confidentiality.' },
          {
            key: 'p5_body',
            label: 'Commitment 05 — Expanded Body',
            type: 'textarea',
            defaultValue:
              "We're happy to sign mutual NDAs before any work begins. Your briefs, your client names, your strategies — all treated with complete discretion.",
          },
          { key: 'p6_title', label: 'Commitment 06 — Title', type: 'text', defaultValue: 'Cancel anytime.' },
          { key: 'p6_short', label: 'Commitment 06 — Tagline', type: 'text', defaultValue: 'Zero lock-in.' },
          {
            key: 'p6_body',
            label: 'Commitment 06 — Expanded Body',
            type: 'textarea',
            defaultValue:
              "Monthly retainers have no minimum term. Scale up when you're busy, pause when you're not. You control the relationship — not a contract.",
          },
          { key: 'cta1_text', label: 'Primary CTA Label', type: 'text', defaultValue: 'Start your first project →' },
          { key: 'cta2_text', label: 'Secondary CTA Label', type: 'text', defaultValue: 'See our work first' },
        ],
      },
    ],
  },

  /* ── 2. ABOUT (100% compatible with existing ABOUT_DEFAULTS keys!) ─── */
  {
    id: 'about',
    name: 'About Us',
    description: 'Company story, mission statement, metrics, team members with photos, values, and CTA.',
    publicPath: '/about',
    group: 'main',
    sections: [
      {
        id: 'hero',
        name: 'Hero Banner',
        description: 'Top story eyebrow, two-line heading, and intro paragraph.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'label', label: 'Eyebrow', type: 'text', defaultValue: ABOUT_DEFAULTS['hero.label'] },
          { key: 'headline_line1', label: 'Headline — Line 1', type: 'text', defaultValue: ABOUT_DEFAULTS['hero.headline_line1'] },
          { key: 'headline_line2', label: 'Headline — Line 2 (Gradient)', type: 'text', defaultValue: ABOUT_DEFAULTS['hero.headline_line2'] },
          { key: 'subline', label: 'Subline', type: 'textarea', defaultValue: ABOUT_DEFAULTS['hero.subline'] },
        ],
      },
      {
        id: 'mission',
        name: 'Mission & Story',
        description: 'Featured pull-quote and three company narrative paragraphs.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'quote', label: 'Featured Quote', type: 'textarea', defaultValue: ABOUT_DEFAULTS['mission.quote'] },
          { key: 'para1', label: 'Paragraph 1', type: 'textarea', defaultValue: ABOUT_DEFAULTS['mission.para1'] },
          { key: 'para2', label: 'Paragraph 2', type: 'textarea', defaultValue: ABOUT_DEFAULTS['mission.para2'] },
          { key: 'para3', label: 'Paragraph 3', type: 'textarea', defaultValue: ABOUT_DEFAULTS['mission.para3'] },
        ],
      },
      {
        id: 'stats',
        name: 'Key Metrics',
        description: 'Four agency performance statistics.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'stat1_value', label: 'Stat 1 — Value', type: 'text', defaultValue: ABOUT_DEFAULTS['stats.stat1_value'] },
          { key: 'stat1_label', label: 'Stat 1 — Label', type: 'text', defaultValue: ABOUT_DEFAULTS['stats.stat1_label'] },
          { key: 'stat2_value', label: 'Stat 2 — Value', type: 'text', defaultValue: ABOUT_DEFAULTS['stats.stat2_value'] },
          { key: 'stat2_label', label: 'Stat 2 — Label', type: 'text', defaultValue: ABOUT_DEFAULTS['stats.stat2_label'] },
          { key: 'stat3_value', label: 'Stat 3 — Value', type: 'text', defaultValue: ABOUT_DEFAULTS['stats.stat3_value'] },
          { key: 'stat3_label', label: 'Stat 3 — Label', type: 'text', defaultValue: ABOUT_DEFAULTS['stats.stat3_label'] },
          { key: 'stat4_value', label: 'Stat 4 — Value', type: 'text', defaultValue: ABOUT_DEFAULTS['stats.stat4_value'] },
          { key: 'stat4_label', label: 'Stat 4 — Label', type: 'text', defaultValue: ABOUT_DEFAULTS['stats.stat4_label'] },
        ],
      },
      {
        id: 'team',
        name: 'Team Members',
        description: 'Leadership cards with replaceable portraits, names, roles, and bios.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'label', label: 'Section Eyebrow', type: 'text', defaultValue: ABOUT_DEFAULTS['team.label'] },
          { key: 'heading', label: 'Section Heading', type: 'text', defaultValue: ABOUT_DEFAULTS['team.heading'] },
          { key: 'member1_photo', label: 'Member 1 — Photo', type: 'image', defaultValue: ABOUT_DEFAULTS['team.member1_photo'] },
          { key: 'member1_name', label: 'Member 1 — Name', type: 'text', defaultValue: ABOUT_DEFAULTS['team.member1_name'] },
          { key: 'member1_role', label: 'Member 1 — Role', type: 'text', defaultValue: ABOUT_DEFAULTS['team.member1_role'] },
          { key: 'member1_bio', label: 'Member 1 — Bio', type: 'textarea', defaultValue: ABOUT_DEFAULTS['team.member1_bio'] },
          { key: 'member2_photo', label: 'Member 2 — Photo', type: 'image', defaultValue: ABOUT_DEFAULTS['team.member2_photo'] },
          { key: 'member2_name', label: 'Member 2 — Name', type: 'text', defaultValue: ABOUT_DEFAULTS['team.member2_name'] },
          { key: 'member2_role', label: 'Member 2 — Role', type: 'text', defaultValue: ABOUT_DEFAULTS['team.member2_role'] },
          { key: 'member2_bio', label: 'Member 2 — Bio', type: 'textarea', defaultValue: ABOUT_DEFAULTS['team.member2_bio'] },
          { key: 'member3_photo', label: 'Member 3 — Photo', type: 'image', defaultValue: ABOUT_DEFAULTS['team.member3_photo'] },
          { key: 'member3_name', label: 'Member 3 — Name', type: 'text', defaultValue: ABOUT_DEFAULTS['team.member3_name'] },
          { key: 'member3_role', label: 'Member 3 — Role', type: 'text', defaultValue: ABOUT_DEFAULTS['team.member3_role'] },
          { key: 'member3_bio', label: 'Member 3 — Bio', type: 'textarea', defaultValue: ABOUT_DEFAULTS['team.member3_bio'] },
          { key: 'member4_photo', label: 'Member 4 — Photo (Optional)', type: 'image', defaultValue: ABOUT_DEFAULTS['team.member4_photo'] },
          { key: 'member4_name', label: 'Member 4 — Name (Optional)', type: 'text', defaultValue: ABOUT_DEFAULTS['team.member4_name'] },
          { key: 'member4_role', label: 'Member 4 — Role', type: 'text', defaultValue: ABOUT_DEFAULTS['team.member4_role'] },
          { key: 'member4_bio', label: 'Member 4 — Bio', type: 'textarea', defaultValue: ABOUT_DEFAULTS['team.member4_bio'] },
        ],
      },
      {
        id: 'values',
        name: 'Core Values',
        description: 'Four operating principles.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'label', label: 'Section Eyebrow', type: 'text', defaultValue: ABOUT_DEFAULTS['values.label'] },
          { key: 'heading', label: 'Section Heading', type: 'text', defaultValue: ABOUT_DEFAULTS['values.heading'] },
          { key: 'value1_title', label: 'Value 01 — Title', type: 'text', defaultValue: ABOUT_DEFAULTS['values.value1_title'] },
          { key: 'value1_body', label: 'Value 01 — Body', type: 'textarea', defaultValue: ABOUT_DEFAULTS['values.value1_body'] },
          { key: 'value2_title', label: 'Value 02 — Title', type: 'text', defaultValue: ABOUT_DEFAULTS['values.value2_title'] },
          { key: 'value2_body', label: 'Value 02 — Body', type: 'textarea', defaultValue: ABOUT_DEFAULTS['values.value2_body'] },
          { key: 'value3_title', label: 'Value 03 — Title', type: 'text', defaultValue: ABOUT_DEFAULTS['values.value3_title'] },
          { key: 'value3_body', label: 'Value 03 — Body', type: 'textarea', defaultValue: ABOUT_DEFAULTS['values.value3_body'] },
          { key: 'value4_title', label: 'Value 04 — Title', type: 'text', defaultValue: ABOUT_DEFAULTS['values.value4_title'] },
          { key: 'value4_body', label: 'Value 04 — Body', type: 'textarea', defaultValue: ABOUT_DEFAULTS['values.value4_body'] },
        ],
      },
      {
        id: 'cta',
        name: 'Bottom CTA',
        description: 'Closing headline and call-to-action button.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'heading', label: 'CTA Heading', type: 'text', defaultValue: ABOUT_DEFAULTS['cta.heading'] },
          { key: 'button_text', label: 'Button Label', type: 'text', defaultValue: ABOUT_DEFAULTS['cta.button_text'] },
        ],
      },
    ],
  },

  /* ── 3. SERVICES OVERVIEW ─────────────────────────────────────────── */
  {
    id: 'services',
    name: 'Services',
    description: 'Services showcase page with 5 alternating service cards, portfolio marquee, and bottom CTA.',
    publicPath: '/services',
    group: 'main',
    sections: [
      {
        id: 'hero',
        name: 'Services Hero',
        description: 'Eyebrow, main heading, and introductory overview.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'What we offer' },
          { key: 'heading_prefix', label: 'Heading — Start', type: 'text', defaultValue: 'Our' },
          { key: 'heading_accent', label: 'Heading — Gradient Word', type: 'text', defaultValue: 'Services' },
          {
            key: 'lead',
            label: 'Lead Paragraph',
            type: 'textarea',
            defaultValue:
              'Creative design and development solutions crafted to help your brand stand out, connect with your audience, and convert.',
          },
        ],
      },
      {
        id: 'services_list',
        name: 'Service Cards',
        description: 'The 5 featured services with titles, descriptions, and illustrations.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: SERVICES_LIST.flatMap((svc, idx) => {
          const n = idx + 1
          return [
            { key: `svc${n}_title`, label: `Service ${n} — Title`, type: 'text' as const, defaultValue: svc.title },
            {
              key: `svc${n}_desc`,
              label: `Service ${n} — Description`,
              type: 'textarea' as const,
              defaultValue: svc.shortDescription,
            },
            {
              key: `svc${n}_image`,
              label: `Service ${n} — Illustration`,
              type: 'image' as const,
              defaultValue: svc.illustration,
            },
            {
              key: `svc${n}_pills`,
              label: `Service ${n} — Deliverable Pills`,
              type: 'pills_list' as const,
              defaultValue: JSON.stringify(svc.deliverables),
            },
          ]
        }),
      },
      {
        id: 'see_our_works',
        name: 'See Our Work',
        description: 'Portfolio marquee section pulling published portfolio projects.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'Selected projects' },
          { key: 'heading', label: 'Heading', type: 'text', defaultValue: 'See Our Work.' },
          { key: 'cta_text', label: 'View All Link Label', type: 'text', defaultValue: 'View all work →' },
        ],
      },
      {
        id: 'cta',
        name: 'Bottom CTA',
        description: 'Closing collaboration call-to-action.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'badge', label: 'Top Badge Label', type: 'text', defaultValue: "Let's Collaborate" },
          { key: 'heading', label: 'Heading', type: 'text', defaultValue: 'Ready to start your project?' },
          {
            key: 'subtitle',
            label: 'Subtitle',
            type: 'textarea',
            defaultValue: "Tell us what your team needs — we'll confirm scope and kick off within 24 hours.",
          },
          { key: 'button_text', label: 'Button Label', type: 'text', defaultValue: 'Start a project →' },
        ],
      },
    ],
  },

  /* ── 4-8. INDIVIDUAL SERVICE DETAIL PAGES ─────────────────────────── */
  ...SERVICES_LIST.map(buildServiceDetailPage),

  /* ── 9. WORK / PORTFOLIO PAGE ─────────────────────────────────────── */
  {
    id: 'work',
    name: 'Work / Portfolio',
    description: 'Portfolio listing page hero, filterable project showcase, and bottom CTA.',
    publicPath: '/work',
    group: 'main',
    sections: [
      {
        id: 'hero',
        name: 'Work Hero',
        description: 'Centered eyebrow, gradient heading, and lead paragraph.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'Our portfolio' },
          { key: 'heading_prefix', label: 'Heading — Start', type: 'text', defaultValue: 'Our' },
          { key: 'heading_accent', label: 'Heading — Gradient Word', type: 'text', defaultValue: 'Work' },
          {
            key: 'lead',
            label: 'Lead Paragraph',
            type: 'textarea',
            defaultValue:
              "From full e-commerce rebuilds to design systems and CRO programmes — work we're proud to show.",
          },
        ],
      },
      {
        id: 'portfolio_grid',
        name: 'Portfolio Grid',
        description: 'Filterable showcase of published portfolio projects (manage projects in Portfolio).',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'empty_text', label: 'Empty Filter Text', type: 'text', defaultValue: 'No work found in this category.' },
        ],
      },
      {
        id: 'cta',
        name: 'Bottom CTA',
        description: 'Closing collaboration call-to-action.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'heading', label: 'Heading', type: 'text', defaultValue: 'Interested in working together?' },
          {
            key: 'subtitle',
            label: 'Subtitle',
            type: 'textarea',
            defaultValue: "Tell us about your project and we'll get back to you instantly.",
          },
          { key: 'button_text', label: 'Button Label', type: 'text', defaultValue: 'Start a project →' },
        ],
      },
    ],
  },

  /* ── 10. PRICING ──────────────────────────────────────────────────── */
  {
    id: 'pricing',
    name: 'Pricing',
    description: 'Retainer plans, enterprise callout, project-based pricing, pricing FAQs, and CTA.',
    publicPath: '/pricing',
    group: 'main',
    sections: [
      {
        id: 'hero',
        name: 'Pricing Hero',
        description: 'Headline, intro copy, and monthly/annual toggle labels.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'Pricing' },
          { key: 'heading_line1', label: 'Heading — Line 1', type: 'text', defaultValue: 'No surprises.' },
          { key: 'heading_line2', label: 'Heading — Line 2 (Gradient)', type: 'text', defaultValue: 'No hidden fees.' },
          {
            key: 'lead',
            label: 'Lead Paragraph',
            type: 'textarea',
            defaultValue:
              'Retainer plans built for agencies who need reliable, expert-level output every month — with the flexibility to scale.',
          },
          { key: 'monthly_label', label: 'Monthly Toggle Label', type: 'text', defaultValue: 'Monthly' },
          { key: 'annual_label', label: 'Annual Toggle Label', type: 'text', defaultValue: 'Annual' },
          { key: 'annual_badge', label: 'Annual Discount Badge', type: 'text', defaultValue: 'Save 15%' },
        ],
      },
      {
        id: 'plans',
        name: 'Retainer Plans & Enterprise',
        description: 'Edit monthly & annual prices, bullet points (add/delete/toggle), and plan details.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'plan1_name', label: 'Plan 1 — Name', type: 'text', defaultValue: 'Starter' },
          { key: 'plan1_tagline', label: 'Plan 1 — Tagline', type: 'text', defaultValue: 'Occasional overflow' },
          { key: 'plan1_monthly_price', label: 'Plan 1 — Monthly Price ($)', type: 'text', defaultValue: '1000' },
          { key: 'plan1_annual_price', label: 'Plan 1 — Annual Price ($ / mo)', type: 'text', defaultValue: '850' },
          { key: 'plan1_hours', label: 'Plan 1 — Hours Badge', type: 'text', defaultValue: '42 hrs / month' },
          {
            key: 'plan1_desc',
            label: 'Plan 1 — Description',
            type: 'textarea',
            defaultValue: 'For agencies testing the waters with white-label support. A reliable extra pair of hands without the overhead.',
          },
          {
            key: 'plan1_features',
            label: 'Plan 1 — Feature Bullet Points',
            type: 'pricing_features',
            defaultValue: JSON.stringify(DEFAULT_PLAN_FEATURES[1]),
          },
          { key: 'plan1_cta', label: 'Plan 1 — CTA Label', type: 'text', defaultValue: 'Get started' },

          { key: 'plan2_name', label: 'Plan 2 — Name', type: 'text', defaultValue: 'Growth' },
          { key: 'plan2_tagline', label: 'Plan 2 — Tagline', type: 'text', defaultValue: 'Most popular' },
          { key: 'plan2_popular_badge', label: 'Plan 2 — Corner Badge', type: 'text', defaultValue: 'Most popular' },
          { key: 'plan2_monthly_price', label: 'Plan 2 — Monthly Price ($)', type: 'text', defaultValue: '2000' },
          { key: 'plan2_annual_price', label: 'Plan 2 — Annual Price ($ / mo)', type: 'text', defaultValue: '1700' },
          { key: 'plan2_hours', label: 'Plan 2 — Hours Badge', type: 'text', defaultValue: '85 hrs / month' },
          {
            key: 'plan2_desc',
            label: 'Plan 2 — Description',
            type: 'textarea',
            defaultValue: 'Our most-used plan. Designed for agencies scaling client work with consistent, reliable demand every month.',
          },
          {
            key: 'plan2_features',
            label: 'Plan 2 — Feature Bullet Points',
            type: 'pricing_features',
            defaultValue: JSON.stringify(DEFAULT_PLAN_FEATURES[2]),
          },
          { key: 'plan2_cta', label: 'Plan 2 — CTA Label', type: 'text', defaultValue: 'Start with Growth' },

          { key: 'plan3_name', label: 'Plan 3 — Name', type: 'text', defaultValue: 'Scale' },
          { key: 'plan3_tagline', label: 'Plan 3 — Tagline', type: 'text', defaultValue: 'Full team overflow' },
          { key: 'plan3_monthly_price', label: 'Plan 3 — Monthly Price ($)', type: 'text', defaultValue: '3000' },
          { key: 'plan3_annual_price', label: 'Plan 3 — Annual Price ($ / mo)', type: 'text', defaultValue: '2550' },
          { key: 'plan3_hours', label: 'Plan 3 — Hours Badge', type: 'text', defaultValue: '168 hrs / month' },
          {
            key: 'plan3_desc',
            label: 'Plan 3 — Description',
            type: 'textarea',
            defaultValue: 'For established agencies that need a committed, always-on design and development partner embedded in their workflow.',
          },
          {
            key: 'plan3_features',
            label: 'Plan 3 — Feature Bullet Points',
            type: 'pricing_features',
            defaultValue: JSON.stringify(DEFAULT_PLAN_FEATURES[3]),
          },
          { key: 'plan3_cta', label: 'Plan 3 — CTA Label', type: 'text', defaultValue: 'Talk to us' },

          { key: 'ent_eyebrow', label: 'Enterprise — Eyebrow', type: 'text', defaultValue: 'Enterprise & custom' },
          { key: 'ent_heading', label: 'Enterprise — Heading', type: 'text', defaultValue: 'Need something custom?' },
          {
            key: 'ent_body',
            label: 'Enterprise — Description',
            type: 'textarea',
            defaultValue:
              'Multi-team setups, dedicated resource blocks, agency partnerships, or bespoke retainer structures — we can build a plan around how you actually work.',
          },
          { key: 'ent_cta', label: 'Enterprise — Button Label', type: 'text', defaultValue: 'Discuss a custom plan →' },
        ],
      },
      {
        id: 'project_pricing',
        name: 'Project-Based Pricing',
        description: 'Six one-off project price estimates and turnaround timelines.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'One-off projects' },
          { key: 'heading', label: 'Heading', type: 'text', defaultValue: 'Project-based pricing' },
          {
            key: 'subline',
            label: 'Subline',
            type: 'textarea',
            defaultValue:
              'Not ready for a retainer? We take on individual projects too. All prices are from-rates — final scoping confirmed before any work begins.',
          },
          { key: 'item1_service', label: 'Item 01 — Service', type: 'text', defaultValue: 'Landing page design' },
          { key: 'item1_timeline', label: 'Item 01 — Timeline', type: 'text', defaultValue: '24–48h' },
          { key: 'item1_price', label: 'Item 01 — Starting Price', type: 'text', defaultValue: '$600' },
          { key: 'item2_service', label: 'Item 02 — Service', type: 'text', defaultValue: 'Full website design (5–10 pages)' },
          { key: 'item2_timeline', label: 'Item 02 — Timeline', type: 'text', defaultValue: '5–7 days' },
          { key: 'item2_price', label: 'Item 02 — Starting Price', type: 'text', defaultValue: '$2,400' },
          { key: 'item3_service', label: 'Item 03 — Service', type: 'text', defaultValue: 'Shopify custom theme' },
          { key: 'item3_timeline', label: 'Item 03 — Timeline', type: 'text', defaultValue: '7–14 days' },
          { key: 'item3_price', label: 'Item 03 — Starting Price', type: 'text', defaultValue: '$2,800' },
          { key: 'item4_service', label: 'Item 04 — Service', type: 'text', defaultValue: 'WordPress build' },
          { key: 'item4_timeline', label: 'Item 04 — Timeline', type: 'text', defaultValue: '5–10 days' },
          { key: 'item4_price', label: 'Item 04 — Starting Price', type: 'text', defaultValue: '$1,800' },
          { key: 'item5_service', label: 'Item 05 — Service', type: 'text', defaultValue: 'Design system / component library' },
          { key: 'item5_timeline', label: 'Item 05 — Timeline', type: 'text', defaultValue: '7–12 days' },
          { key: 'item5_price', label: 'Item 05 — Starting Price', type: 'text', defaultValue: '$2,200' },
          { key: 'item6_service', label: 'Item 06 — Service', type: 'text', defaultValue: 'CRO test design (per variant)' },
          { key: 'item6_timeline', label: 'Item 06 — Timeline', type: 'text', defaultValue: '24h' },
          { key: 'item6_price', label: 'Item 06 — Starting Price', type: 'text', defaultValue: '$350' },
          { key: 'cta_text', label: 'CTA Button Label', type: 'text', defaultValue: 'Tell Us What You Need →' },
        ],
      },
      {
        id: 'faq',
        name: 'Pricing FAQs',
        description: 'Frequently asked questions about billing and retainers.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'FAQ' },
          { key: 'heading', label: 'Heading', type: 'text', defaultValue: 'Pricing questions' },
          { key: 'q1', label: 'Question 1', type: 'text', defaultValue: 'Do unused hours roll over?' },
          {
            key: 'a1',
            label: 'Answer 1',
            type: 'textarea',
            defaultValue:
              "Hours are scoped per month and don't roll over, but we're flexible — if you're consistently using less than your plan, we'll suggest downsizing. If you need more in a given month, top-up hours are available.",
          },
          { key: 'q2', label: 'Question 2', type: 'text', defaultValue: 'Can I switch plans month-to-month?' },
          {
            key: 'a2',
            label: 'Answer 2',
            type: 'textarea',
            defaultValue:
              'Yes. Monthly retainers have no minimum term. Upgrade, downgrade, or cancel with 30 days notice. We believe the relationship should be based on results, not contracts.',
          },
          { key: 'q3', label: 'Question 3', type: 'text', defaultValue: 'What\'s included in "all services" on Scale?' },
          {
            key: 'a3',
            label: 'Answer 3',
            type: 'textarea',
            defaultValue:
              'Everything: UI/UX design, Shopify development, WordPress builds, CRO test design, design systems work, and ongoing retainer management. Handled by the right person for each task.',
          },
          { key: 'q4', label: 'Question 4', type: 'text', defaultValue: 'Do you work on individual projects without a retainer?' },
          {
            key: 'a4',
            label: 'Answer 4',
            type: 'textarea',
            defaultValue:
              'Absolutely. Our project-based pricing below covers one-off briefs. Retainers simply offer better value, faster response times, and guaranteed capacity.',
          },
          { key: 'q5', label: 'Question 5', type: 'text', defaultValue: 'Are there any setup fees?' },
          {
            key: 'a5',
            label: 'Answer 5',
            type: 'textarea',
            defaultValue:
              'None. You brief us, we confirm scope and pricing, and work starts. No onboarding fees, no tooling costs, no hidden extras on any invoice.',
          },
        ],
      },
      {
        id: 'cta',
        name: 'Bottom CTA',
        description: 'Closing conversion prompt and trust chips.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'badge', label: 'Top Badge Label', type: 'text', defaultValue: "Let's Collaborate" },
          { key: 'heading', label: 'Heading', type: 'text', defaultValue: 'Ready to get started?' },
          {
            key: 'lead',
            label: 'Lead Paragraph',
            type: 'textarea',
            defaultValue:
              "Tell us about your agency and what you need. We'll confirm which plan fits and kick off within 24 hours.",
          },
          { key: 'cta1_text', label: 'Primary Button Label', type: 'text', defaultValue: 'Start a conversation →' },
          { key: 'cta2_text', label: 'Secondary Link Label', type: 'text', defaultValue: 'See our work first' },
          { key: 'reply_note', label: 'Card Footer Note', type: 'text', defaultValue: 'Usually reply within 24 hours' },
        ],
      },
    ],
  },

  /* ── 11. BLOG ─────────────────────────────────────────────────────── */
  {
    id: 'blog',
    name: 'Blog',
    description: 'Blog index page header and article listing labels.',
    publicPath: '/blog',
    group: 'main',
    sections: [
      {
        id: 'hero',
        name: 'Blog Hero',
        description: 'Blog section eyebrow, headline, and intro copy.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'Perspectives' },
          { key: 'heading_prefix', label: 'Heading — Line 1', type: 'text', defaultValue: 'Notes on craft' },
          { key: 'heading_accent', label: 'Heading — Line 2 (Gradient)', type: 'text', defaultValue: '& practice.' },
          {
            key: 'lead',
            label: 'Lead Paragraph',
            type: 'textarea',
            defaultValue:
              'Thinking out loud on design, development, and building digital products that actually perform.',
          },
        ],
      },
      {
        id: 'posts_list',
        name: 'Articles Listing',
        description: 'Published articles grid powered by your Blog Posts database.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'read_more_text', label: 'Featured Button Label', type: 'text', defaultValue: 'Read article →' },
          { key: 'empty_text', label: 'Empty State Text', type: 'text', defaultValue: 'No posts yet. Check back soon.' },
        ],
      },
    ],
  },

  /* ── 12. CONTACT ──────────────────────────────────────────────────── */
  {
    id: 'contact',
    name: 'Contact',
    description: 'Contact hero, studio details, quick FAQs, inquiry form, and agency CTA strip.',
    publicPath: '/contact',
    group: 'main',
    sections: [
      {
        id: 'hero',
        name: 'Contact Hero',
        description: 'Eyebrow, two-line heading, and lead copy.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'Get in touch' },
          { key: 'headline_line1', label: 'Headline — Line 1', type: 'text', defaultValue: "Let's build something" },
          { key: 'headline_line2', label: 'Headline — Line 2 (Gradient)', type: 'text', defaultValue: 'great together.' },
          {
            key: 'lead',
            label: 'Lead Paragraph',
            type: 'textarea',
            defaultValue:
              "Fill in the form and we'll get back to you instantly. No sales call required — just tell us what you need.",
          },
        ],
      },
      {
        id: 'contact_main',
        name: 'Contact Details & Form',
        description: 'Direct email, response time, availability card, quick FAQs, and project inquiry form.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'email', label: 'Contact Email', type: 'text', defaultValue: 'hello@brightants.com' },
          { key: 'response_time', label: 'Response Time Text', type: 'text', defaultValue: 'instantly' },
          { key: 'availability_line1', label: 'Availability — Line 1', type: 'text', defaultValue: 'Remote-first · Global time zones' },
          {
            key: 'availability_line2',
            label: 'Availability — Line 2',
            type: 'text',
            defaultValue: 'Mon–Fri active, weekends available for urgent requests',
          },
          { key: 'faq1_q', label: 'FAQ 1 — Question', type: 'text', defaultValue: 'How fast do you turn work around?' },
          {
            key: 'faq1_a',
            label: 'FAQ 1 — Answer',
            type: 'textarea',
            defaultValue:
              "Our standard turnaround is 24 hours for most design tasks. For larger projects, we agree timelines upfront. We've never missed a committed deadline.",
          },
          { key: 'faq2_q', label: 'FAQ 2 — Question', type: 'text', defaultValue: 'Do you work under NDA?' },
          {
            key: 'faq2_a',
            label: 'FAQ 2 — Answer',
            type: 'textarea',
            defaultValue:
              "Absolutely. We're happy to sign NDAs and work under complete confidentiality. White-label delivery is our default, not an add-on.",
          },
          { key: 'faq3_q', label: 'FAQ 3 — Question', type: 'text', defaultValue: 'What does your pricing look like?' },
          {
            key: 'faq3_a',
            label: 'FAQ 3 — Answer',
            type: 'textarea',
            defaultValue:
              'We offer project-based pricing and monthly retainers. Rates are competitive with mid-market agencies — significantly below top-tier London or NYC studios with the same quality output.',
          },
          { key: 'faq4_q', label: 'FAQ 4 — Question', type: 'text', defaultValue: 'Can you work in our tools?' },
          {
            key: 'faq4_a',
            label: 'FAQ 4 — Answer',
            type: 'textarea',
            defaultValue:
              'Yes. We work in Figma, Sketch, Adobe XD, Shopify, WordPress, and most project management tools. Just tell us what you use.',
          },
          { key: 'faq5_q', label: 'FAQ 5 — Question', type: 'text', defaultValue: 'Do you take on small projects?' },
          {
            key: 'faq5_a',
            label: 'FAQ 5 — Answer',
            type: 'textarea',
            defaultValue:
              "We're flexible. Whether it's a single landing page or an ongoing monthly retainer, we'll find a model that works for both of us.",
          },
        ],
      },
      {
        id: 'agency_cta',
        name: 'Agency CTA Strip',
        description: 'White-label agency partnership footer strip.',
        reorderable: true,
        hideable: true,
        deletable: true,
        fields: [
          { key: 'heading', label: 'Heading', type: 'text', defaultValue: 'Working with an agency?' },
          {
            key: 'subtitle',
            label: 'Subtitle',
            type: 'textarea',
            defaultValue: "We specialise in white-label support. Let's talk about how we can plug in.",
          },
          { key: 'button_text', label: 'Button Label', type: 'text', defaultValue: 'Get in touch →' },
        ],
      },
    ],
  },

  /* ── 13. GLOBAL HEADER & FOOTER ───────────────────────────────────── */
  {
    id: 'global',
    name: 'Header & Footer',
    description: 'Site-wide navigation bar, brand logo, and footer copy shared across all public pages.',
    publicPath: '/',
    group: 'global',
    sections: [
      {
        id: 'header',
        name: 'Header & Navigation',
        description: 'Top brand logo, navigation labels, and primary CTA button.',
        reorderable: false,
        hideable: false,
        deletable: false,
        fields: [
          { key: 'logo_image', label: 'Header Logo Image', type: 'image', defaultValue: '/logo.png' },
          { key: 'mobile_logo_image', label: 'Mobile Logo Image', type: 'image', defaultValue: '/logo-mobile.png' },
          { key: 'nav_services', label: 'Nav Link — Services', type: 'text', defaultValue: 'Services' },
          { key: 'nav_pricing', label: 'Nav Link — Pricing', type: 'text', defaultValue: 'Pricing' },
          { key: 'nav_work', label: 'Nav Link — Work', type: 'text', defaultValue: 'Work' },
          { key: 'nav_about', label: 'Nav Link — About', type: 'text', defaultValue: 'About' },
          { key: 'nav_blog', label: 'Nav Link — Blog', type: 'text', defaultValue: 'Blog' },
          { key: 'nav_contact', label: 'Nav Link — Contact Us', type: 'text', defaultValue: 'Contact Us' },
          { key: 'cta_text', label: 'Header CTA Button', type: 'text', defaultValue: 'Start a project →' },
        ],
      },
      {
        id: 'footer',
        name: 'Site Footer',
        description: 'Footer logo, tagline, availability badge, contact details, and copyright line.',
        reorderable: false,
        hideable: true,
        deletable: false,
        fields: [
          { key: 'logo_image', label: 'Footer Logo Image', type: 'image', defaultValue: '/logo.png' },
          {
            key: 'tagline',
            label: 'Brand Tagline',
            type: 'textarea',
            defaultValue:
              'Expert design & development overflow for agencies and product teams worldwide. Delivered in 24 hours.',
          },
          { key: 'availability_badge', label: 'Availability Badge', type: 'text', defaultValue: 'Taking new projects now' },
          { key: 'email', label: 'Contact Email', type: 'text', defaultValue: 'hello@brightants.com' },
          { key: 'response_line', label: 'Response Line', type: 'text', defaultValue: 'Instant response' },
          { key: 'hours_line', label: 'Working Hours Line', type: 'text', defaultValue: 'Mon–Fri · All time zones' },
          { key: 'copyright_brand', label: 'Copyright Brand Name', type: 'text', defaultValue: 'BrightAnts' },
        ],
      },
    ],
  },
]

export const CMS_PAGES_MAP: Record<AllowedCmsPage, CmsPageDefinition> =
  CMS_PAGES.reduce(
    (acc, page) => {
      acc[page.id] = page
      return acc
    },
    {} as Record<AllowedCmsPage, CmsPageDefinition>
  )

export function getCmsPageDefinition(pageId: string): CmsPageDefinition | null {
  return (CMS_PAGES_MAP as Record<string, CmsPageDefinition | undefined>)[pageId] ?? null
}

export function getPublicPathsForCmsPage(pageId: AllowedCmsPage): string[] {
  if (pageId === 'global') {
    return ['/', '/about', '/services', '/work', '/pricing', '/blog', '/contact']
  }
  const def = CMS_PAGES_MAP[pageId]
  return def ? [def.publicPath] : []
}
