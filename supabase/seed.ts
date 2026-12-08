import { createClient } from '@supabase/supabase-js'
import bcrypt from 'bcryptjs'
import { existsSync, readFileSync } from 'fs'
import { resolve } from 'path'
import { ABOUT_SEED_ROWS } from '../src/lib/about-content'
import { SERVICES_SEED_ROWS } from '../src/lib/services-content'

// Load .env / .env.local if running via tsx outside Next.js
for (const envFile of ['.env.local', '.env']) {
  const fullPath = resolve(process.cwd(), envFile)
  if (!existsSync(fullPath)) continue
  for (const line of readFileSync(fullPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIndex = trimmed.indexOf('=')
    if (eqIndex === -1) continue
    const key = trimmed.slice(0, eqIndex).trim()
    const rawVal = trimmed.slice(eqIndex + 1).trim()
    const value = rawVal.replace(/^(['"])(.*)\1$/, '$2')
    if (!process.env[key]) {
      process.env[key] = value
    }
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
const supabaseServiceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error(
    'Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_SECRET_KEY) in environment.'
  )
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
})

function assertNoError(error: { message: string } | null, context: string) {
  if (error) {
    throw new Error(`${context}: ${error.message}`)
  }
}

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@brightants.com'
  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || 'ChangeMe123!',
    12
  )

  const { error: userErr } = await supabase.from('users').upsert(
    {
      email: adminEmail,
      password: hashedPassword,
      name: 'BrightAnts Admin',
      role: 'admin',
    },
    { onConflict: 'email', ignoreDuplicates: true }
  )
  assertNoError(userErr, 'Seed admin user')

  const settings = [
    { key: 'site_name', value: 'BrightAnts' },
    { key: 'site_email', value: 'hello@brightants.com' },
    { key: 'site_phone', value: '+1 (555) 000-0000' },
    { key: 'site_address', value: 'Remote-first, Worldwide' },
    { key: 'hero_headline', value: "We're the team\nbehind your team." },
    {
      key: 'hero_subline',
      value:
        'BrightAnts extends agencies and companies with elite design and development support — fast, reliable, and built to scale.',
    },
    {
      key: 'seo_title',
      value: 'BrightAnts — Design & Development Support for Agencies',
    },
    {
      key: 'seo_description',
      value:
        'BrightAnts provides premium design and development overflow support to agencies and companies. 24-hour turnaround, senior talent, agency-grade quality.',
    },
    { key: 'twitter_handle', value: '@brightants' },
    { key: 'linkedin_url', value: 'https://linkedin.com/company/brightants' },
  ]

  const { error: settingsErr } = await supabase
    .from('site_settings')
    .upsert(settings, { onConflict: 'key' })
  assertNoError(settingsErr, 'Seed site settings')

  const portfolioItems = [
    {
      slug: 'apex-commerce-redesign',
      title: 'Apex Commerce',
      client: 'Apex Retail Group',
      category: 'Shopify Development',
      description:
        'Full Shopify rebuild for a £50M e-commerce brand — custom theme, headless architecture, 34% conversion uplift.',
      challenge:
        'Apex Retail Group had an ageing Shopify store that was underperforming on mobile and suffering from slow page loads. Their conversion rate had stagnated at 1.8% despite significant traffic growth, and the UX was creating friction at every step of the purchase funnel.',
      solution:
        'We rebuilt their Shopify store from the ground up with a headless architecture using Hydrogen, a fully custom Liquid theme for the storefront, and a comprehensive CRO programme. Page load times dropped by 62%, mobile conversion improved by 41%, and overall revenue increased by 34% in the first quarter post-launch.',
      tags: ['Shopify', 'Headless', 'Liquid', 'CRO'],
      featured: true,
      sort_order: 0,
      published: true,
    },
    {
      slug: 'vantage-saas-dashboard',
      title: 'Vantage Dashboard',
      client: 'Vantage Analytics',
      category: 'SaaS Product Design',
      description:
        'End-to-end product design for a B2B analytics SaaS platform — onboarding, dashboards, admin, and mobile.',
      challenge:
        'Vantage Analytics had a powerful data product but a UI that made it nearly impossible to use. Their churn rate was high, trial-to-paid conversion was below industry average, and support tickets were dominated by "how do I do X" questions — a classic UX failure signal.',
      solution:
        'We conducted a full UX audit and redesigned the entire product from onboarding through to advanced dashboard configuration. We created a component library in Figma, redesigned the onboarding flow to achieve first-value in under 5 minutes, and built a mobile companion app for on-the-go monitoring. Trial-to-paid conversion increased by 28% and support tickets reduced by 45%.',
      tags: ['Product Design', 'Figma', 'UX', 'Dashboard'],
      featured: true,
      sort_order: 1,
      published: true,
    },
    {
      slug: 'terra-brand-web',
      title: 'Terra Brand & Web',
      client: 'Terra Ventures',
      category: 'Web Design',
      description:
        'Brand identity and marketing site for a climate-tech startup — editorial layout, motion-forward design.',
      challenge:
        'Terra Ventures was raising their Series A and needed a brand and website that could stand alongside established players while communicating their unique position in the climate-tech space. They had 6 weeks before their investor roadshow.',
      solution:
        'We developed a full brand identity system — logo, typography, colour palette, and motion language — and built a marketing site that combined editorial storytelling with data visualisations showing their environmental impact. The site launched in 5 weeks. Terra closed their Series A oversubscribed.',
      tags: ['Web Design', 'Branding', 'Motion', 'Figma'],
      featured: true,
      sort_order: 2,
      published: true,
    },
    {
      slug: 'peak-cro-system',
      title: 'Peak CRO System',
      client: 'Peak Performance',
      category: 'CRO Test Design',
      description:
        '12-month CRO testing programme — 40+ test designs, hypothesis framework, 18% revenue increase.',
      challenge:
        'Peak Performance had a high-traffic e-commerce site but had never run a structured CRO programme. They were making design changes based on intuition rather than evidence, and had no way to measure the impact of changes they did make.',
      solution:
        'We built a complete CRO infrastructure: hypothesis framework, test prioritisation scoring, design variants for 40+ experiments, and a reporting dashboard. By month 3 we had our first statistically significant winner — a redesigned product page that lifted conversion 12%. Over 12 months, cumulative improvements drove an 18% increase in revenue without increasing traffic.',
      tags: ['CRO', 'A/B Testing', 'Conversion', 'Analytics'],
      featured: false,
      sort_order: 3,
      published: true,
    },
    {
      slug: 'slate-design-system',
      title: 'Slate Design System',
      client: 'Slate Technologies',
      category: 'Design Systems',
      description:
        'Complete Figma design system with 200+ components, token architecture, and full developer documentation.',
      challenge:
        'Slate Technologies had 4 product teams working independently, each maintaining their own component libraries. The result was visual inconsistency across products, duplicated design work, and a development team constantly re-implementing the same UI patterns.',
      solution:
        'We designed and built Slate — a unified design system with 200+ components, a comprehensive token architecture covering colour, spacing, typography, and motion, and full documentation for both designers and engineers. We ran 3 training workshops and created a contribution framework so teams could extend the system themselves. Design time for new features reduced by 35%.',
      tags: ['Design Systems', 'Figma', 'Tokens', 'Documentation'],
      featured: false,
      sort_order: 4,
      published: true,
    },
    {
      slug: 'nexus-landing-suite',
      title: 'Nexus Landing Suite',
      client: 'Nexus Growth',
      category: 'Landing Page Design',
      description:
        '7 high-converting landing pages for a growth marketing agency — each AB tested and optimised.',
      challenge:
        'Nexus Growth was running paid campaigns across 7 different service lines but sending all traffic to a single generic homepage. Their cost per acquisition was high and the lack of message match between ad copy and landing page was killing their Quality Score on Google Ads.',
      solution:
        'We designed 7 dedicated landing pages — one per service line — each with tight message alignment to the corresponding ad creative, a clear value proposition, social proof tailored to the audience, and a frictionless contact form. We then ran A/B tests on each page and iterated to the winning variant. Average CVR across all pages was 8.3%, well above their previous 2.1% baseline.',
      tags: ['Landing Pages', 'CRO', 'Figma', 'Conversion'],
      featured: false,
      sort_order: 5,
      published: true,
    },
  ]

  const { error: portfolioErr } = await supabase
    .from('portfolio_items')
    .upsert(portfolioItems, { onConflict: 'slug', ignoreDuplicates: true })
  assertNoError(portfolioErr, 'Seed portfolio items')

  const pageContents = [
    { page: 'home', section: 'hero', key: 'headline_line1', value: 'We power the teams' },
    { page: 'home', section: 'hero', key: 'headline_line2', value: "behind the world's best brands." },
    { page: 'home', section: 'hero', key: 'subline', value: 'BrightAnts extends agencies and companies with elite design and development support — fast, reliable, and built to scale.' },
    { page: 'home', section: 'hero', key: 'label', value: 'Design & Development Support' },
    { page: 'home', section: 'hero', key: 'stat1_value', value: '24h' },
    { page: 'home', section: 'hero', key: 'stat1_label', value: 'Turnaround' },
    { page: 'home', section: 'hero', key: 'stat2_value', value: '100%' },
    { page: 'home', section: 'hero', key: 'stat2_label', value: 'Senior' },
    { page: 'home', section: 'hero', key: 'stat3_value', value: '50+' },
    { page: 'home', section: 'hero', key: 'stat3_label', value: 'Projects' },
    { page: 'home', section: 'hero', key: 'cta1_text', value: 'Start a project →' },
    { page: 'home', section: 'hero', key: 'cta1_href', value: '/contact' },
    { page: 'home', section: 'hero', key: 'cta2_text', value: 'See our work' },
    { page: 'home', section: 'hero', key: 'cta2_href', value: '/work' },
    { page: 'home', section: 'services', key: 'label', value: 'What we do' },
    { page: 'home', section: 'services', key: 'heading', value: 'Services built for agencies.' },
    { page: 'home', section: 'services', key: 'subheading', value: 'From one-off design tasks to ongoing embedded support. We cover the full spectrum.' },
    { page: 'home', section: 'whyus', key: 'label', value: 'Why BrightAnts' },
    { page: 'home', section: 'whyus', key: 'heading', value: 'What makes us different.' },
    { page: 'home', section: 'whyus', key: 'subheading', value: 'There are many design agencies. Here is why high-performing teams choose BrightAnts when volume spikes.' },
    { page: 'home', section: 'whyus', key: 'reason1_title', value: '24-Hour Turnaround' },
    { page: 'home', section: 'whyus', key: 'reason1_body', value: 'Brief us today, receive work by tomorrow morning. Our distributed team spans time zones specifically so your deadlines never slip.' },
    { page: 'home', section: 'whyus', key: 'reason2_title', value: 'Senior Talent Only' },
    { page: 'home', section: 'whyus', key: 'reason2_body', value: 'Every designer and developer at BrightAnts is senior-level. No juniors, no account managers in the way. You talk directly to the people doing the work.' },
    { page: 'home', section: 'whyus', key: 'reason3_title', value: 'Budget-Friendly' },
    { page: 'home', section: 'whyus', key: 'reason3_body', value: 'Premium execution at mid-market rates. We built our model to give agencies better margins, not take them.' },
    { page: 'home', section: 'whyus', key: 'reason4_title', value: 'True Partnership' },
    { page: 'home', section: 'whyus', key: 'reason4_body', value: 'We work as an invisible extension of your team — joining standups, using your tools, matching your process exactly.' },
    { page: 'home', section: 'whyus', key: 'reason5_title', value: 'Flexible Engagement' },
    { page: 'home', section: 'whyus', key: 'reason5_body', value: 'Project-based, retainer, or ad-hoc. Scale up or down by the month, not locked into long-term minimums.' },
    { page: 'home', section: 'whyus', key: 'reason6_title', value: 'White-Label Ready' },
    { page: 'home', section: 'whyus', key: 'reason6_body', value: 'All work delivered under your brand. NDAs and full confidentiality are our default, not an add-on.' },
    { page: 'home', section: 'process', key: 'label', value: 'How we work' },
    { page: 'home', section: 'process', key: 'heading', value: 'Simple process, serious results.' },
    { page: 'home', section: 'process', key: 'step1_title', value: 'Brief' },
    { page: 'home', section: 'process', key: 'step1_body', value: 'Share your scope, goals, and timeline. We ask the right questions and start immediately — no weeks-long onboarding.' },
    { page: 'home', section: 'process', key: 'step2_title', value: 'Match' },
    { page: 'home', section: 'process', key: 'step2_body', value: 'We assign the right talent to your project — designers or developers who have done exactly this type of work before.' },
    { page: 'home', section: 'process', key: 'step3_title', value: 'Deliver' },
    { page: 'home', section: 'process', key: 'step3_body', value: 'Production-ready work, fast. Files, assets, and handoffs are clean, documented, and ready to ship without rework.' },
    { page: 'home', section: 'process', key: 'step4_title', value: 'Iterate' },
    { page: 'home', section: 'process', key: 'step4_body', value: 'We work in feedback loops, not batched deliverables. Revisions are built in — not charged as extras.' },
    { page: 'home', section: 'testimonials', key: 'label', value: 'Client voices' },
    { page: 'home', section: 'testimonials', key: 'testimonial1_quote', value: "BrightAnts became our invisible design team. Every brief came back polished, on time, without the endless back-and-forth we'd grown used to." },
    { page: 'home', section: 'testimonials', key: 'testimonial1_author', value: 'Sarah Chen' },
    { page: 'home', section: 'testimonials', key: 'testimonial1_role', value: 'Creative Director' },
    { page: 'home', section: 'testimonials', key: 'testimonial1_company', value: 'Momentum Digital' },
    { page: 'home', section: 'testimonials', key: 'testimonial2_quote', value: 'We doubled our client capacity without hiring. BrightAnts handles all our overflow Shopify work and the quality is indistinguishable from in-house.' },
    { page: 'home', section: 'testimonials', key: 'testimonial2_author', value: 'James Whitfield' },
    { page: 'home', section: 'testimonials', key: 'testimonial2_role', value: 'CEO' },
    { page: 'home', section: 'testimonials', key: 'testimonial2_company', value: 'Forge Agency' },
    { page: 'home', section: 'testimonials', key: 'testimonial3_quote', value: 'For CRO test design, nobody comes close. They understand the hypothesis, design for the test, and deliver variants that actually move the needle.' },
    { page: 'home', section: 'testimonials', key: 'testimonial3_author', value: 'Priya Nair' },
    { page: 'home', section: 'testimonials', key: 'testimonial3_role', value: 'Head of CRO' },
    { page: 'home', section: 'testimonials', key: 'testimonial3_company', value: 'Scale Labs' },
    { page: 'home', section: 'testimonials', key: 'testimonial4_quote', value: "The 24-hour turnaround isn't a marketing promise — it's just how they work. Brief at 5pm, designs in the morning standup. Every time." },
    { page: 'home', section: 'testimonials', key: 'testimonial4_author', value: 'Marcus Olsen' },
    { page: 'home', section: 'testimonials', key: 'testimonial4_role', value: 'Head of Product' },
    { page: 'home', section: 'testimonials', key: 'testimonial4_company', value: 'Vantage SaaS' },
    { page: 'home', section: 'cta', key: 'label', value: 'Get started' },
    { page: 'home', section: 'cta', key: 'heading', value: 'Ready to extend your team?' },
    { page: 'home', section: 'cta', key: 'subheading', value: "Tell us what you need. We'll get back to you within 24 hours with a clear plan." },
    { page: 'home', section: 'cta', key: 'guarantee1', value: 'No long-term commitment required' },
    { page: 'home', section: 'cta', key: 'guarantee2', value: '24-hour response guaranteed' },
    { page: 'home', section: 'cta', key: 'guarantee3', value: 'Confidential & NDA-ready' },
    { page: 'home', section: 'availability', key: 'label', value: 'Support model' },
    { page: 'home', section: 'availability', key: 'heading', value: 'Always on. Always fast.' },
    { page: 'home', section: 'availability', key: 'pull_quote', value: 'We needed 3 test designs overnight. BrightAnts delivered all three by 9am.' },
    { page: 'home', section: 'availability', key: 'pull_quote_attr', value: '— Head of CRO, UK E-commerce Agency' },
    ...ABOUT_SEED_ROWS,
    ...SERVICES_SEED_ROWS,
  ]

  const { error: contentErr } = await supabase
    .from('page_contents')
    .upsert(pageContents, { onConflict: 'page,section,key' })
  assertNoError(contentErr, 'Seed page contents')

  const posts = [
    {
      slug: 'why-agencies-use-overflow-partners',
      title: 'Why Smart Agencies Use Overflow Design Partners',
      excerpt:
        "The best creative teams don't try to do everything in-house. Here's why the smartest studios are building hybrid team models.",
      content: `<p>The pressure on creative agencies has never been higher. Clients expect faster turnarounds, broader capabilities, and consistent quality — all while budgets stay flat or shrink.</p>

<p>The agencies winning today aren't necessarily the biggest. They're the most adaptive. And increasingly, that adaptability comes from knowing when to extend your team externally rather than trying to staff everything internally.</p>

<h2>The Case for Overflow Partners</h2>

<p>When you take on a new project, you face a familiar dilemma: hire full-time staff you can't guarantee work for, or turn down revenue. Neither option is great.</p>

<p>An overflow design partner breaks this binary. You keep your core team lean and senior. When volume spikes, you pull in a trusted external team that already understands your standards and workflow.</p>

<h2>What to Look for in a Design Partner</h2>

<p>Not all overflow support is equal. The best partnerships share a few characteristics:</p>

<ul>
<li><strong>Fast onboarding</strong> — You shouldn't spend two weeks getting an overflow partner up to speed.</li>
<li><strong>Consistent quality</strong> — The work should match your studio's standards, not require heavy revision.</li>
<li><strong>Clear communication</strong> — A good partner communicates like a colleague, not a vendor.</li>
<li><strong>Flexible engagement</strong> — Project-based, retainer, or ad-hoc — you need options.</li>
</ul>

<p>At BrightAnts, we've built our entire model around becoming the invisible extension of high-performing teams. We don't take credit. We deliver work that makes your team look great.</p>`,
      category: 'Strategy',
      published: true,
      published_at: new Date('2024-03-15').toISOString(),
      read_time: 4,
      author: 'BrightAnts Team',
      cover_image: null,
    },
    {
      slug: 'cro-design-that-actually-converts',
      title: 'CRO Design That Actually Converts: Beyond Button Colors',
      excerpt:
        'Most CRO advice focuses on tactical tweaks. We look at the structural decisions that drive real conversion gains.',
      content: `<p>Conversion rate optimisation has a reputation problem. Too many articles focus on button colours, CTA copy, and above-the-fold layout — the kind of advice that makes for easy blog posts but rarely moves the needle meaningfully.</p>

<p>Real CRO design goes deeper. It starts with understanding what's actually breaking in your users' decision-making process, then designing interventions that address those specific friction points.</p>

<h2>The Hierarchy of CRO Impact</h2>

<p>Not all optimisations are equal. In our experience, there's a rough hierarchy:</p>

<ol>
<li><strong>Offer clarity</strong> — Users should immediately understand what they're getting and why it matters to them.</li>
<li><strong>Trust architecture</strong> — Social proof, guarantees, and credibility signals at the right moments.</li>
<li><strong>Friction reduction</strong> — Every unnecessary step, field, or decision is a conversion killer.</li>
<li><strong>Visual hierarchy</strong> — Guiding attention toward the desired action.</li>
<li><strong>Micro-interactions</strong> — Feedback loops that reduce anxiety and increase confidence.</li>
</ol>

<p>Most teams start at level 4 or 5. The biggest wins are almost always at levels 1–3.</p>

<h2>Designing Tests, Not Just Variants</h2>

<p>Good CRO design is hypothesis-driven. Before you design anything, you should be able to complete this sentence: "We believe that [users] struggle to [do X] because [Y], so we'll test [Z] and measure success by [metric]."</p>

<p>Without that structure, you're just decorating.</p>`,
      category: 'CRO',
      published: true,
      published_at: new Date('2024-04-02').toISOString(),
      read_time: 5,
      author: 'BrightAnts Team',
      cover_image: null,
    },
    {
      slug: 'building-a-design-system-for-agencies',
      title: 'Building a Design System Your Clients Will Actually Use',
      excerpt:
        "A design system that lives only in Figma is a design system that fails. Here's how to build one that survives handoff.",
      content: `<p>We've seen it dozens of times. An agency invests serious time building a comprehensive design system for a client — components, tokens, documentation, the works. Six months later, the client's team is creating one-off designs that bear no resemblance to the system.</p>

<p>The system failed. But not because it was poorly designed. It failed because it wasn't designed for how the client team actually works.</p>

<h2>The Adoption Problem</h2>

<p>Design systems fail at the handoff, not the creation. The gap between "here's the system" and "we use the system" is where most projects stall.</p>

<p>The fix isn't better documentation (though that helps). It's designing the system to be so obviously useful that adoption becomes the path of least resistance.</p>

<h2>Principles for Adoptable Design Systems</h2>

<p><strong>Start with the 20% that covers 80% of use cases.</strong> A focused system that covers the most common patterns is infinitely more useful than a comprehensive system that's too complex to navigate.</p>

<p><strong>Name things the way your clients think.</strong> "Primary button" means nothing to a marketing manager. "CTA button" might. Know your audience.</p>

<p><strong>Build in escape hatches.</strong> If using the system for edge cases requires jumping through too many hoops, people will abandon it. Document the intentional ways to deviate.</p>

<p><strong>Version it from day one.</strong> A system that can't evolve will be abandoned when the product needs to change.</p>`,
      category: 'Design Systems',
      published: true,
      published_at: new Date('2024-04-20').toISOString(),
      read_time: 6,
      author: 'BrightAnts Team',
      cover_image: null,
    },
  ]

  const { error: postsErr } = await supabase
    .from('blog_posts')
    .upsert(posts, { onConflict: 'slug', ignoreDuplicates: true })
  assertNoError(postsErr, 'Seed blog posts')

  const { count } = await supabase
    .from('inquiries')
    .select('id', { count: 'exact', head: true })
    .eq('email', 'sample@example.com')

  if (!count) {
    const { error: inqErr } = await supabase.from('inquiries').insert({
      name: 'Sample Inquiry',
      email: 'sample@example.com',
      company: 'Example Agency',
      message:
        'We need help with overflow design support for a large e-commerce project. Can we schedule a call?',
      status: 'new',
    })
    assertNoError(inqErr, 'Seed sample inquiry')
  }

  console.log('✅ Supabase database seeded successfully')
}

main().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
