export interface ServiceTool {
  name: string
  labelLines: string[]
  icon: string
  category: string
  color: string
}

export interface ServiceFaqItem {
  question: string
  answer: string
}

export interface ServiceDetail {
  slug: string
  title: string
  shortDescription: string
  detailParagraphs: string[]
  illustration: string
  accent: 'blue' | 'red'
  deliverables: string[]
  tools: ServiceTool[]
  faqs: ServiceFaqItem[]
  seoTitle: string
  seoDescription: string
}

export const SERVICES_LIST: ServiceDetail[] = [
  {
    slug: 'graphics-design',
    title: 'Graphics Design',
    shortDescription:
      "At BrightAnts, we understand that design is more than just aesthetics — it's a powerful tool for communication. Our graphic design services combine creativity, innovation, and functionality to help your brand stand out, convey its message, and connect with its audience.",
    detailParagraphs: [
      'We transform ideas into visually stunning designs that captivate and communicate. Whether you need striking brand visuals, engaging marketing materials, or eye-catching digital graphics, our team of creative experts delivers designs that make a lasting impact.',
      "We blend creativity with strategy to ensure your brand's message is powerful and persuasive. Let's bring your vision to life!",
    ],
    illustration: '/services/illustrations/graphics-design.svg',
    accent: 'blue',
    deliverables: [
      'Logo design',
      'Branding and identity design',
      'Digital and print advertisements',
      'Packaging design',
      'Print collateral (business cards, brochures, posters)',
    ],
    tools: [
      {
        name: 'Adobe Photoshop',
        labelLines: ['Adobe', 'Photoshop'],
        icon: '/services/tools/photoshop.svg',
        category: 'Photo Editing',
        color: '#31A8FF',
      },
      {
        name: 'Adobe Illustrator',
        labelLines: ['Adobe', 'Illustrator'],
        icon: '/services/tools/illustrator.svg',
        category: 'Vector Design',
        color: '#FF9A00',
      },
      {
        name: 'Adobe Lightroom',
        labelLines: ['Adobe', 'Lightroom'],
        icon: '/services/tools/lightroom.svg',
        category: 'Photo Retouching',
        color: '#31A8FF',
      },
      {
        name: 'Canva',
        labelLines: ['Canva'],
        icon: '/services/tools/canva.svg',
        category: 'Visual Design',
        color: '#00C4CC',
      },
    ],
    faqs: [
      {
        question: 'What file formats will I receive with my graphic design deliverables?',
        answer:
          'You receive complete print-ready and web-optimized files including vector source files (AI, EPS, SVG), high-resolution PDFs with bleed marks, and PNG/JPG exports tailored for every platform.',
      },
      {
        question: 'How fast is the turnaround time for branding or graphic design projects?',
        answer:
          'Most single-asset tasks and marketing visuals are turned around within 24 hours. Comprehensive brand identity or packaging systems follow a clear milestone schedule agreed upfront.',
      },
      {
        question: 'Do you follow our existing brand guidelines?',
        answer:
          'Yes. Whether you have a full brand book or just a logo and color palette, we match your typography, tone, and visual rules seamlessly — or help you build a brand guideline from scratch.',
      },
      {
        question: 'How many revision rounds are included?',
        answer:
          'We include unlimited revisions until every visual detail aligns with your goals. Our goal is to deliver presentation-ready artwork without friction or surprise fees.',
      },
      {
        question: 'Can BrightAnts work white-label for our creative agency?',
        answer:
          'Absolutely. White-label delivery and NDA protection are standard at BrightAnts. All deliverables are handed off cleanly under your agency name.',
      },
    ],
    seoTitle: 'Graphics Design Services',
    seoDescription:
      'Logo design, branding and identity, packaging, and digital & print advertisements crafted by BrightAnts creative designers.',
  },
  {
    slug: 'digital-media-design',
    title: 'Digital Media Design',
    shortDescription:
      "In the fast-paced digital world, visuals matter more than ever. At BrightAnts, we craft immersive and engaging digital experiences that elevate your brand across all online platforms. From concept to execution, we bring creativity and strategy together to make your brand shine in the digital space.",
    detailParagraphs: [
      "In today's fast-paced digital world, your brand's online presence needs to be bold, engaging, and visually stunning. At BrightAnts, we specialize in Digital Media Design that helps businesses stand out across all digital platforms. Whether it's social media, websites, video content, or online advertising, we create eye-catching visuals that captivate audiences and drive engagement.",
      "Our approach combines creativity with strategy, ensuring that your brand not only looks great but also delivers results. Whether you're launching a campaign, promoting a product, or enhancing your brand's digital footprint, we bring ideas to life with powerful visual storytelling.",
      "Let's create digital experiences that leave a lasting impression!",
    ],
    illustration: '/services/illustrations/digital-media.svg',
    accent: 'red',
    deliverables: [
      'Social media graphics',
      'Digital marketing materials',
      'Email marketing templates',
      'Banner ads and display ads',
      'Infographics and data visualizations',
    ],
    tools: [
      {
        name: 'Adobe Photoshop',
        labelLines: ['Adobe', 'Photoshop'],
        icon: '/services/tools/photoshop.svg',
        category: 'Photo Editing',
        color: '#31A8FF',
      },
      {
        name: 'Adobe Illustrator',
        labelLines: ['Adobe', 'Illustrator'],
        icon: '/services/tools/illustrator.svg',
        category: 'Vector Design',
        color: '#FF9A00',
      },
      {
        name: 'Adobe Lightroom',
        labelLines: ['Adobe', 'Lightroom'],
        icon: '/services/tools/lightroom.svg',
        category: 'Photo Retouching',
        color: '#31A8FF',
      },
      {
        name: 'Canva',
        labelLines: ['Canva'],
        icon: '/services/tools/canva.svg',
        category: 'Visual Design',
        color: '#00C4CC',
      },
    ],
    faqs: [
      {
        question: 'Which platforms do you size digital media graphics for?',
        answer:
          'We design platform-ready creative suites for Instagram, LinkedIn, Facebook, YouTube, X, Google Display Network, and email marketing tools like Klaviyo and Mailchimp.',
      },
      {
        question: 'Can you deliver editable templates for our internal marketing team?',
        answer:
          'Yes! We can deliver clean, modular templates in Figma, Photoshop, or Canva so your marketing team can swap copy and imagery quickly for recurring campaigns.',
      },
      {
        question: 'Do you design ad creative variations for A/B testing?',
        answer:
          'Definitely. We regularly produce multi-variant display ads, paid social carousels, and banner sets structured specifically to test hooks, layouts, and calls to action.',
      },
      {
        question: 'How quickly can we get campaign assets delivered?',
        answer:
          'Standard campaign graphics and ad sets are delivered within 24 hours, making it easy to keep up with product launches, seasonal promotions, and high-velocity ad schedules.',
      },
      {
        question: 'Can we book ongoing monthly digital media design support?',
        answer:
          'Yes. You can engage us per campaign or through a flexible monthly retainer with no long-term lock-in, scaling creative output up or down whenever you need.',
      },
    ],
    seoTitle: 'Digital Media Design Services',
    seoDescription:
      'Social media graphics, email marketing templates, banner ads, and infographics designed to drive engagement across every digital channel.',
  },
  {
    slug: 'ui-and-ux',
    title: 'UI and UX',
    shortDescription:
      "Great design isn't just about looks — it's about experience. At BrightAnts, we craft seamless, intuitive, and visually engaging user interfaces that enhance user journeys and drive engagement. Our UI/UX design process blends creativity with usability, ensuring your digital products are both beautiful and highly functional.",
    detailParagraphs: [
      "A great digital experience isn't just about aesthetics — it's about functionality, usability, and engagement. At BrightAnts, we craft intuitive and visually striking UI (User Interface) and UX (User Experience) designs that enhance user interactions and elevate your brand's digital presence.",
      'Our expert designers blend creativity with strategy, ensuring that every website, mobile app, or digital product we design is user-friendly, seamless, and impactful. We prioritize user needs, making sure your audience enjoys a smooth, engaging, and frustration-free experience.',
    ],
    illustration: '/services/illustrations/ui-ux.svg',
    accent: 'blue',
    deliverables: [
      'Wireframing and prototyping',
      'Interface for web and mobile applications',
      'Interaction design',
      'User experience research and testing',
    ],
    tools: [
      {
        name: 'Figma',
        labelLines: ['Figma'],
        icon: '/services/tools/figma.svg',
        category: 'UI & Design',
        color: '#F24E1E',
      },
      {
        name: 'Adobe XD',
        labelLines: ['Adobe', 'XD'],
        icon: '/services/tools/xd.svg',
        category: 'UI & Prototyping',
        color: '#FF61F6',
      },
      {
        name: 'Adobe Photoshop',
        labelLines: ['Adobe', 'Photoshop'],
        icon: '/services/tools/photoshop.svg',
        category: 'Photo Editing',
        color: '#31A8FF',
      },
      {
        name: 'Adobe Illustrator',
        labelLines: ['Adobe', 'Illustrator'],
        icon: '/services/tools/illustrator.svg',
        category: 'Vector Design',
        color: '#FF9A00',
      },
    ],
    faqs: [
      {
        question: 'How do you prepare UI/UX files for developer handoff?',
        answer:
          'Every Figma or Adobe XD deliverable is structured with auto-layout, named layers, reusable components, spacing tokens, responsive breakpoints, and interactive prototype flows so developers can build without guesswork.',
      },
      {
        question: 'Do you design for both web applications and mobile apps?',
        answer:
          'Yes. We design SaaS dashboards, web platforms, and native iOS/Android mobile apps, following platform-specific human interface and accessibility guidelines.',
      },
      {
        question: 'Can you audit and redesign an existing product with poor UX?',
        answer:
          'Yes. We start with a heuristic UX audit to identify drop-off points and usability friction, then deliver modernized wireframes, prototypes, and high-fidelity UI screens.',
      },
      {
        question: 'Do you include interactive prototypes for stakeholder or user testing?',
        answer:
          'Yes, clickable Figma prototypes are included so you can validate user flows with your team, investors, or real users before writing a single line of production code.',
      },
      {
        question: 'Can you collaborate directly inside our Slack, Jira, or Notion workspace?',
        answer:
          'Of course. We plug straight into your product team workflow, join design reviews if needed, and keep communication fast and transparent.',
      },
    ],
    seoTitle: 'UI and UX Design Services',
    seoDescription:
      'Wireframing, prototyping, web and mobile app interfaces, interaction design, and UX research crafted by BrightAnts.',
  },
  {
    slug: 'web-design',
    title: 'Web Design',
    shortDescription:
      'Your website is the digital face of your brand — make it unforgettable. At BrightAnts, we create stunning, responsive, and high-performing websites that captivate visitors and drive results. Our designs blend aesthetics with functionality, ensuring seamless navigation and a flawless user experience across all devices.',
    detailParagraphs: [
      'Your website is the digital storefront of your brand — it should be visually compelling, easy to navigate, and designed to convert visitors into customers. At BrightAnts, we specialize in custom web design that blends creativity with functionality, ensuring your website not only looks stunning but also delivers an exceptional user experience.',
      "A great website isn't just about aesthetics — it's about performance, responsiveness, and usability. Whether you need a brand-new website, a redesign, or an optimized landing page, our expert designers craft sleek, modern, and engaging web experiences that align with your brand identity and business goals.",
    ],
    illustration: '/services/illustrations/web-design.svg',
    accent: 'red',
    deliverables: [
      'Partial or full Website design',
      'Design audit',
      'UX optimization',
      'User journey design for modules and widgets',
      'Creative strategy development',
    ],
    tools: [
      {
        name: 'Figma',
        labelLines: ['Figma'],
        icon: '/services/tools/figma.svg',
        category: 'UI & Design',
        color: '#F24E1E',
      },
      {
        name: 'Adobe XD',
        labelLines: ['Adobe', 'XD'],
        icon: '/services/tools/xd.svg',
        category: 'UI & Prototyping',
        color: '#FF61F6',
      },
      {
        name: 'Adobe Photoshop',
        labelLines: ['Adobe', 'Photoshop'],
        icon: '/services/tools/photoshop.svg',
        category: 'Photo Editing',
        color: '#31A8FF',
      },
      {
        name: 'Adobe Illustrator',
        labelLines: ['Adobe', 'Illustrator'],
        icon: '/services/tools/illustrator.svg',
        category: 'Vector Design',
        color: '#FF9A00',
      },
    ],
    faqs: [
      {
        question: 'Are all websites designed to be fully responsive across devices?',
        answer:
          'Yes. Every page is thoughtfully designed across desktop, tablet, and mobile viewports so navigation, typography, and conversion actions perform seamlessly on every screen size.',
      },
      {
        question: 'Can you redesign just a few key pages instead of a full website?',
        answer:
          'Absolutely. Whether you need a single high-converting landing page, a refreshed homepage, or a complete multi-page site overhaul, we scope flexibly around your priorities.',
      },
      {
        question: 'Do you optimize layouts for conversions and user journeys?',
        answer:
          'Yes. Our web design process prioritizes visual hierarchy, trust architecture, clear calls to action, and friction-free user journeys to turn visitors into qualified leads or customers.',
      },
      {
        question: 'Can BrightAnts also develop the website after designing it?',
        answer:
          'Yes! We can hand off clean, dev-ready Figma files to your engineering team or build the live site for you on WordPress, Shopify, or a modern Next.js stack.',
      },
      {
        question: 'What do you need from us to get started on a web design brief?',
        answer:
          'Just share your goals, target audience, brand assets, and any reference sites you like. We will clarify anything missing upfront and kick off immediately.',
      },
    ],
    seoTitle: 'Web Design Services',
    seoDescription:
      'Custom responsive website design, UX audits, user journey optimization, and creative strategy built to convert visitors into customers.',
  },
  {
    slug: 'wordpress',
    title: 'WordPress',
    shortDescription:
      "Powerful, flexible, and easy to manage — WordPress is the backbone of millions of websites worldwide. At BrightAnts, we specialize in crafting custom WordPress solutions that are fast, secure, and built to scale. Whether you need a brand-new site, a redesign, or ongoing support, we've got you covered.",
    detailParagraphs: [
      "Powerful, flexible, and user-friendly — WordPress is the world's most popular content management system, trusted by businesses of all sizes. At BrightAnts, we specialize in creating custom WordPress solutions that are visually stunning, high-performing, and easy to manage. Whether you need a brand-new website, a custom theme, or ongoing support, our team ensures that your site is built for success.",
      'With a strong focus on design, functionality, and performance, we craft WordPress websites that not only reflect your brand identity but also provide an exceptional user experience. Our expert developers use cutting-edge tools and best practices to ensure your website is secure, fast, and scalable.',
    ],
    illustration: '/services/illustrations/wordpress.svg',
    accent: 'blue',
    deliverables: [
      'Website Design and Development',
      'WooCommerce Solutions',
      'Performance Optimization',
      'Security Audits and Services',
    ],
    tools: [
      {
        name: 'Elementor',
        labelLines: ['Elementor'],
        icon: '/services/tools/elementor.svg',
        category: 'Page Builder',
        color: '#DB3157',
      },
      {
        name: 'Beaver Builder',
        labelLines: ['Beaver', 'Builder'],
        icon: '/services/tools/beaver-builder.svg',
        category: 'Page Builder',
        color: '#2B8FD9',
      },
      {
        name: 'Divi',
        labelLines: ['Divi'],
        icon: '/services/tools/divi.svg',
        category: 'Theme & Builder',
        color: '#8969FF',
      },
      {
        name: 'SeedProd',
        labelLines: ['SeedProd'],
        icon: '/services/tools/seedprod.svg',
        category: 'Landing Pages',
        color: '#FF7A2F',
      },
    ],
    faqs: [
      {
        question: 'Can you convert our Figma or Adobe XD designs into WordPress?',
        answer:
          'Yes. We build pixel-accurate WordPress sites from your Figma or XD designs using Elementor, Beaver Builder, Divi, SeedProd, or lightweight custom themes with ACF.',
      },
      {
        question: 'Will our team be able to easily edit pages and content after launch?',
        answer:
          'Definitely. We structure every build with clean reusable blocks and intuitive admin controls so your non-technical team can update copy, images, and blog posts effortlessly.',
      },
      {
        question: 'Do you build and customize WooCommerce stores?',
        answer:
          'Yes. We handle full WooCommerce store builds, custom product templates, checkout optimization, payment/shipping integrations, and conversion improvements.',
      },
      {
        question: 'Can you speed up our slow existing WordPress website?',
        answer:
          'Yes. Our performance optimization covers Core Web Vitals, asset minification, image compression, database cleanup, caching configuration, and removing bloated plugins.',
      },
      {
        question: 'Do you offer ongoing WordPress maintenance and security audits?',
        answer:
          'Yes. We provide security hardening, malware checks, safe plugin/core updates, automated backups, and ongoing technical support whenever you need it.',
      },
    ],
    seoTitle: 'WordPress Development Services',
    seoDescription:
      'Custom WordPress website design & development, WooCommerce solutions, performance optimization, and security audits by BrightAnts.',
  },
]

export const NEED_HELP_CTA = {
  heading: 'Need Some Help?',
  paragraphs: [
    'Got a project in mind but not sure where to start? Whether you need a stunning new design, a website revamp, or expert advice on your digital presence, BrightAnts is here to help! Our team of creative professionals is ready to bring your vision to life with innovative design solutions tailored to your needs.',
    "Let's collaborate and create something amazing together. Get in touch today, and let's make your ideas shine!",
  ],
  ctaLabel: 'Get a Quote →',
  ctaHref: '/contact',
}

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_LIST.find((service) => service.slug === slug)
}

export function getAllServiceSlugs(): string[] {
  return SERVICES_LIST.map((service) => service.slug)
}

export function getOtherServices(currentSlug: string): ServiceDetail[] {
  return SERVICES_LIST.filter((service) => service.slug !== currentSlug)
}
