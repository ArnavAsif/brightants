export interface ServiceTool {
  name: string
  labelLines: string[]
  icon: string
}

export interface ServiceDetail {
  slug: string
  number: string
  title: string
  shortDescription: string
  detailParagraphs: string[]
  illustration: string
  accent: 'blue' | 'red'
  deliverables: string[]
  tools: ServiceTool[]
  seoTitle: string
  seoDescription: string
}

export interface WorkingProcessCard {
  step: number
  numberSvg: string
  iconSvg: string
  gradient: string
  phases: Array<{
    title: string
    description: string
  }>
}

export interface OfficeLocation {
  label: string
  addressLines: string[]
  phone: string
  phoneHref: string
  email?: string
}

export const SERVICES_LIST: ServiceDetail[] = [
  {
    slug: 'graphics-design',
    number: '01',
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
      },
      {
        name: 'Adobe Illustrator',
        labelLines: ['Adobe', 'Illustrator'],
        icon: '/services/tools/illustrator.svg',
      },
      {
        name: 'Adobe Lightroom',
        labelLines: ['Adobe', 'Lightroom'],
        icon: '/services/tools/lightroom.svg',
      },
      {
        name: 'Canva',
        labelLines: ['Canva'],
        icon: '/services/tools/canva.svg',
      },
    ],
    seoTitle: 'Graphics Design Services',
    seoDescription:
      'Logo design, branding and identity, packaging, and digital & print advertisements crafted by BrightAnts creative designers.',
  },
  {
    slug: 'digital-media-design',
    number: '02',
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
      },
      {
        name: 'Adobe Illustrator',
        labelLines: ['Adobe', 'Illustrator'],
        icon: '/services/tools/illustrator.svg',
      },
      {
        name: 'Adobe Lightroom',
        labelLines: ['Adobe', 'Lightroom'],
        icon: '/services/tools/lightroom.svg',
      },
      {
        name: 'Canva',
        labelLines: ['Canva'],
        icon: '/services/tools/canva.svg',
      },
    ],
    seoTitle: 'Digital Media Design Services',
    seoDescription:
      'Social media graphics, email marketing templates, banner ads, and infographics designed to drive engagement across every digital channel.',
  },
  {
    slug: 'ui-and-ux',
    number: '03',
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
      },
      {
        name: 'Adobe XD',
        labelLines: ['Adobe', 'XD'],
        icon: '/services/tools/xd.svg',
      },
      {
        name: 'Adobe Photoshop',
        labelLines: ['Adobe', 'Photoshop'],
        icon: '/services/tools/photoshop.svg',
      },
      {
        name: 'Adobe Illustrator',
        labelLines: ['Adobe', 'Illustrator'],
        icon: '/services/tools/illustrator.svg',
      },
    ],
    seoTitle: 'UI and UX Design Services',
    seoDescription:
      'Wireframing, prototyping, web and mobile app interfaces, interaction design, and UX research crafted by BrightAnts.',
  },
  {
    slug: 'web-design',
    number: '04',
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
      },
      {
        name: 'Adobe XD',
        labelLines: ['Adobe', 'XD'],
        icon: '/services/tools/xd.svg',
      },
      {
        name: 'Adobe Photoshop',
        labelLines: ['Adobe', 'Photoshop'],
        icon: '/services/tools/photoshop.svg',
      },
      {
        name: 'Adobe Illustrator',
        labelLines: ['Adobe', 'Illustrator'],
        icon: '/services/tools/illustrator.svg',
      },
    ],
    seoTitle: 'Web Design Services',
    seoDescription:
      'Custom responsive website design, UX audits, user journey optimization, and creative strategy built to convert visitors into customers.',
  },
  {
    slug: 'wordpress',
    number: '05',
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
      },
      {
        name: 'Beaver Builder',
        labelLines: ['Beaver', 'Builder'],
        icon: '/services/tools/beaver-builder.svg',
      },
      {
        name: 'Divi',
        labelLines: ['Divi'],
        icon: '/services/tools/divi.svg',
      },
      {
        name: 'SeedProd',
        labelLines: ['SeedProd'],
        icon: '/services/tools/seedprod.svg',
      },
    ],
    seoTitle: 'WordPress Development Services',
    seoDescription:
      'Custom WordPress website design & development, WooCommerce solutions, performance optimization, and security audits by BrightAnts.',
  },
]

export const WHY_BRIGHTANTS = {
  heading: 'Why BrightAnts?',
  description:
    "We don't just design — we create experiences that captivate, engage, and inspire. Our team of passionate creatives and strategic thinkers is dedicated to delivering high-quality design solutions that set your brand apart. Whether it's branding, web design, digital media, or UI/UX, we bring innovation and expertise to every project.",
  illustration: '/services/illustrations/why-brightants.svg',
  pillars: [
    'Creative Excellence',
    'Tailored Solutions',
    'User-Centered Design',
    'Cutting-Edge Innovation',
    'Reliable & Collaborative',
  ],
}

export const WORKING_PROCESS_CARDS: WorkingProcessCard[] = [
  {
    step: 1,
    numberSvg: '/services/process/step-1.svg',
    iconSvg: '/services/process/icon-1.svg',
    gradient: 'linear-gradient(135deg, #3E35F5 0%, rgba(71, 255, 175, 0.85) 100%)',
    phases: [
      {
        title: 'Consultation',
        description:
          'We have a detailed conversation with you to fully understand your goals and industry. From there, we conduct thorough market research to guide the process.',
      },
      {
        title: 'Proposal & Agreement',
        description:
          "We provide you with a detailed proposal outlining the project scope, timeline, and costs. Once you're happy and give approval, we'll move forward with a formal agreement.",
      },
    ],
  },
  {
    step: 2,
    numberSvg: '/services/process/step-2.svg',
    iconSvg: '/services/process/icon-2.svg',
    gradient: 'linear-gradient(135deg, #E12929 0%, #2D31C6 100%)',
    phases: [
      {
        title: 'Concept Development',
        description:
          'Our team creates initial concepts, sketches, and prototypes based on your vision, ensuring each design aligns with your expectations and needs.',
      },
      {
        title: 'Feedback and Amends',
        description:
          'We collaborate closely with you, presenting designs for your feedback and making necessary adjustments to ensure alignment with your goals and vision.',
      },
    ],
  },
  {
    step: 3,
    numberSvg: '/services/process/step-3.svg',
    iconSvg: '/services/process/icon-3.svg',
    gradient: 'linear-gradient(135deg, #FFA600 0%, #F80F5E 100%)',
    phases: [
      {
        title: 'Finalization and Delivery',
        description:
          'Upon approval, we finalize all design assets, ensuring they meet technical specifications. Delivery of completed assets is then made to the client.',
      },
      {
        title: 'Support',
        description:
          'We conduct quality assurance checks to maintain high standards. Ongoing support, including training and assistance, is provided as needed.',
      },
    ],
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

export const SERVICE_OFFICES: OfficeLocation[] = [
  {
    label: 'Bangladesh Office',
    addressLines: ['House 19, Road 6,', 'Block E, Banasree', 'Dhaka-1219'],
    phone: '+880 1309296713',
    phoneHref: 'tel:+8801309296713',
    email: 'info@brightants.com',
  },
  {
    label: 'UK Office',
    addressLines: ['China Works', '100 Black Prince Rd', 'London', 'SE1 7SJ'],
    phone: '+36306358061',
    phoneHref: 'tel:+36306358061',
  },
]

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_LIST.find((service) => service.slug === slug)
}

export function getAllServiceSlugs(): string[] {
  return SERVICES_LIST.map((service) => service.slug)
}

export function getOtherServices(currentSlug: string): ServiceDetail[] {
  return SERVICES_LIST.filter((service) => service.slug !== currentSlug)
}
