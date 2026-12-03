export interface ServiceItem {
  number: string
  title: string
  category: string
  description: string
  briefOption: string
  imageSrc: string
  imageAlt: string
}

export interface ProjectItem {
  id: string
  number: string
  category: string
  tag: string
  title: string
  description: string
  url: string
  displayUrl: string
  logoSrc: string
  logoAlt: string
  showcaseSrc: string
  showcaseAlt: string
  highlights: string[]
}

export interface RouteMeta {
  path: string
  label: string
  title: string
  description: string
}

export const SITE = {
  brand: 'PHENY',
  siteUrl: 'https://www.wasswastephen.online',
  ownerName: 'Wasswa Stephen',
  fullName: 'Wasswa Makubuya Stephen',
  role: 'Creative Technologist',
  location: 'Kampala, Uganda',
  locationShort: 'Kampala, UG',
  disciplinesLine: 'Visual Design · Web · UI/UX · Engineering',
  heroStatement:
    'I turn ideas into thoughtful digital experiences through design, technology, and purposeful problem-solving.',
  portraitSrc: '/assets/wasswa-stephen.png',
  portraitAlt: 'Professional portrait of Wasswa Stephen',
  visuals: {
    heroHome: '/assets/visuals/hero-home-backdrop.jpg',
    studioCraft: '/assets/visuals/studio-craft.jpg',
    philosophyArchitecture: '/assets/visuals/philosophy-architecture.jpg',
    collaborationBrief: '/assets/visuals/collaboration-brief.jpg',
    webUiux: '/assets/visuals/service-web-uiux.jpg',
    landingPages: '/assets/visuals/service-landing-pages.jpg',
    brandIdentity: '/assets/visuals/service-brand-identity.jpg',
    digitalMedia: '/assets/visuals/service-digital-media.jpg',
    digitalPresentations: '/assets/visuals/service-digital-presentations.jpg',
  },
  availability: {
    status: 'Available for projects',
    detail: 'Design & Development',
  },
  education: {
    program: 'Professional Certificate in Software Engineering',
    institution: 'Victoria University Kampala, Institute of Advanced Technical Studies',
  },
  about: {
    eyebrow: 'About PHENY',
    headlineLead: 'Where visual thinking meets ',
    headlineAccent: 'purposeful technology.',
    summaryPrimary:
      'I am a Software Engineering student and creative technologist passionate about visual communication, digital products and user-centered experiences.',
    summarySecondary:
      'I combine graphic design, web design, UI/UX principles and software engineering to create digital solutions that are visually compelling, functional and purposeful.',
    extendedBio:
      'Currently pursuing a Professional Certificate in Software Engineering at Victoria University Kampala (Institute of Advanced Technical Studies), I operate at the intersection of technology, digital media, and visual craft — building systems that are structured, accessible, and built to serve people clearly.',
    competencies: ['Graphic Design', 'Web Design', 'UI/UX', 'Software Engineering'],
    philosophy: {
      eyebrow: 'Design Philosophy',
      statement: 'Clean design. Clear communication. Purposeful technology.',
      description:
        'I believe great design is not only about how something looks, but also how clearly it communicates, how naturally it works and how effectively it serves its purpose.',
      pillars: [
        {
          number: '01',
          title: 'Clarity Before Complexity',
          description:
            'Every layout, typographic hierarchy, and interface flow is shaped to communicate without visual noise.',
        },
        {
          number: '02',
          title: 'Systems Over Shortcuts',
          description:
            'Consistent design tokens, semantic structure, and maintainable engineering that scale cleanly over time.',
        },
        {
          number: '03',
          title: 'Purposeful Problem-Solving',
          description:
            'Bridging visual storytelling and software craft so brands and organizations reach real people effectively.',
        },
      ],
    },
    technicalFocus: [
      {
        label: 'Design & Visual Systems',
        items: 'Brand Identity · Posters & Flyers · Social Graphics · Presentation Decks',
      },
      {
        label: 'Web & Interface Engineering',
        items: 'HTML · CSS · TypeScript · React · Tailwind CSS · Responsive UI/UX',
      },
      {
        label: 'Digital Media Production',
        items: 'Digital Content Design · Audio Engineering · Livestream Workflow Systems',
      },
    ],
  },
  contact: {
    email: 'wasswastephen24@gmail.com',
    whatsappDisplay: '+256 701 951404',
    whatsappHref: 'https://wa.me/256701951404',
    mtnDisplay: '+256 763 260974',
    mtnHref: 'tel:+256763260974',
    socials: [
      { id: 'linkedin' as const, label: 'LinkedIn', href: 'https://linkedin.com/in/stephen-wasswa', external: true },
      { id: 'github' as const, label: 'GitHub', href: 'https://github.com/Wasswa-Phen', external: true },
      { id: 'instagram' as const, label: 'Instagram', href: 'https://instagram.com/wasswa_phen', external: true },
      { id: 'facebook' as const, label: 'Facebook', href: 'https://facebook.com/WasswaPhenDaniel', external: true },
      { id: 'email' as const, label: 'Email', href: 'mailto:wasswastephen24@gmail.com', external: false },
      { id: 'whatsapp' as const, label: 'WhatsApp', href: 'https://wa.me/256701951404', external: true },
    ],
  },
  googleAppsScriptUrl:
    'https://script.google.com/macros/s/AKfycbxCrYWGljy6VRhz_a4wJRZ7A3J_pc9OpKnB4VAYftwpZw0pKNVMa4qxEdRA_uhhTn9i/exec',
} as const

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Graphic Design',
    category: 'Visual Communication',
    description: 'Campaigns, visual graphics and communication assets that make ideas clear and memorable.',
    briefOption: 'Graphic Design, Posters & Flyers',
    imageSrc: '/assets/visuals/service-graphic-print.jpg',
    imageAlt: 'Swiss-style geometric graphic design grid compositions on warm paper',
  },
  {
    number: '02',
    title: 'Brand & Visual Identity',
    category: 'Brand Systems',
    description: 'Distinct identity systems built to give growing brands confidence and consistency.',
    briefOption: 'Brand & Visual Identity',
    imageSrc: '/assets/visuals/service-brand-identity.jpg',
    imageAlt: 'Deep navy cloth brand guidelines book, stationery cards, and grid rulers',
  },
  {
    number: '03',
    title: 'Posters & Flyers',
    category: 'Print & Campaign',
    description: 'Event posters, promotional flyers and editorial print layouts structured for immediate readability.',
    briefOption: 'Graphic Design, Posters & Flyers',
    imageSrc: '/assets/visuals/service-posters-flyers.jpg',
    imageAlt: 'Three framed minimalist exhibition posters in deep navy and cobalt blue',
  },
  {
    number: '04',
    title: 'Social Media Graphics',
    category: 'Digital Campaigns',
    description: 'Cohesive campaign visuals and adaptable social assets designed for clarity across digital channels.',
    briefOption: 'Social Media Content & Assets',
    imageSrc: '/assets/visuals/service-social-campaigns.jpg',
    imageAlt: 'Smartphones alongside modular square social media campaign cards',
  },
  {
    number: '05',
    title: 'Web Design',
    category: 'Digital Experience',
    description: 'Responsive digital experiences where strong visual direction meets intuitive interaction.',
    briefOption: 'Web Development / Full Build',
    imageSrc: '/assets/visuals/service-landing-pages.jpg',
    imageAlt: 'Modern laptop on travertine block showing responsive web architecture',
  },
  {
    number: '06',
    title: 'UI/UX Design',
    category: 'Product Interface',
    description: 'User-centered interface systems, wireframes and user journeys shaped around real workflows.',
    briefOption: 'UI/UX & Product Design',
    imageSrc: '/assets/visuals/service-web-uiux.jpg',
    imageAlt: 'Desktop monitor and tablet displaying a modular UI/UX design system',
  },
  {
    number: '07',
    title: 'Website & Landing Page Design',
    category: 'Conversion & Presence',
    description: 'Focused website and landing page builds structured to communicate clearly and drive inquiries.',
    briefOption: 'Website & Landing Page Design',
    imageSrc: '/assets/visuals/studio-craft.jpg',
    imageAlt: 'Studio laptop displaying structured landing page layout grids and brand swatches',
  },
  {
    number: '08',
    title: 'Digital Content Design',
    category: 'Media & Production',
    description: 'Purposeful visual assets and digital media graphics built for modern content and streaming platforms.',
    briefOption: 'Social Media Content & Assets',
    imageSrc: '/assets/visuals/service-digital-media.jpg',
    imageAlt: 'Studio broadcast monitor and precision audio interface for digital media production',
  },
  {
    number: '09',
    title: 'Presentation Design',
    category: 'Decks & Storytelling',
    description: 'Clear pitch decks and structured presentation slides crafted to make complex ideas easy to follow.',
    briefOption: 'Presentation & Deck Design',
    imageSrc: '/assets/visuals/service-digital-presentations.jpg',
    imageAlt: 'Widescreen display presenting structured executive keynote data visuals',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tandt-junior-school',
    number: '01',
    category: 'Web Design & Development',
    tag: 'Client-hosted website',
    title: 'T&T Junior School Website',
    description:
      'Designed and developed the primary web presence for T&T Junior School, focusing on clear information architecture and mobile accessibility.',
    url: 'https://tandtjuniorschool.com',
    displayUrl: 'tandtjuniorschool.com',
    logoSrc: '/assets/tandt-school-logo.png',
    logoAlt: 'T & T Junior School Crest Logo',
    showcaseSrc: '/assets/visuals/tandt-web-showcase.jpg',
    showcaseAlt: 'Laptop and mobile showcase of a modern academic school web platform',
    highlights: ['Information Architecture', 'Responsive Web Design', 'Mobile Accessibility'],
  },
]

export const PROJECT_BRIEF_OPTIONS = {
  services: [
    'Brand & Visual Identity',
    'Website & Landing Page Design',
    'UI/UX & Product Design',
    'Web Development / Full Build',
    'Graphic Design, Posters & Flyers',
    'Social Media Content & Assets',
    'Presentation & Deck Design',
    'Multiple Services / Comprehensive',
  ],
  budgets: [
    { value: 'Under UGX 500,000', label: 'Under UGX 500,000 (Basic design/task)' },
    { value: 'UGX 500,000 - 1,500,000', label: 'UGX 500,000 - 1,500,000 (Standard)' },
    { value: 'UGX 1,500,000 - 4,000,000', label: 'UGX 1,500,000 - 4,000,000 (Growth / Custom)' },
    { value: 'UGX 4,000,000+', label: 'UGX 4,000,000+ (High impact / Comprehensive)' },
    { value: 'Flexible / Discussion', label: 'Flexible / Need quotation' },
  ],
  timelines: [
    'Within 1 Week (Urgent)',
    '1 - 2 Weeks',
    '2 - 4 Weeks',
    '1 - 2 Months',
    'Flexible / No rush',
  ],
} as const

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    title: 'Wasswa Stephen (PHENY) — Creative Technologist & Designer',
    description:
      'Portfolio of Wasswa Stephen (PHENY) — Creative Technologist working across Graphic Design, Web Design, UI/UX, and Software Engineering in Kampala, Uganda.',
  },
  {
    path: '/about',
    label: 'About',
    title: 'About Wasswa Stephen (PHENY) — Creative Technologist & Designer',
    description:
      'Learn about Wasswa Stephen (PHENY) — Software Engineering student at Victoria University Kampala combining graphic design, web design, UI/UX, and purposeful problem-solving.',
  },
  {
    path: '/services',
    label: 'Services',
    title: 'Services — Graphic Design, Web & UI/UX | PHENY',
    description:
      'Explore 9 visual and digital design services by Wasswa Stephen (PHENY) in Kampala, Uganda: graphic design, brand identity, web design, UI/UX, and presentation design.',
  },
  {
    path: '/work',
    label: 'Work',
    title: 'Selected Work & Testimonials | PHENY — Wasswa Stephen',
    description:
      'Explore selected digital work by Wasswa Stephen (PHENY), featuring the client-hosted website for T&T Junior School and client feedback space.',
  },
  {
    path: '/contact',
    label: 'Contact',
    title: "Contact PHENY — Wasswa Stephen | Let's Create Together",
    description:
      'Get in touch with Wasswa Stephen (PHENY) via WhatsApp, MTN phone, email, or the direct inquiry form for design and technology collaborations.',
  },
  {
    path: '/start-project',
    label: 'Start a Project',
    title: 'Start a Project — Project Brief & Inquiries | PHENY',
    description:
      'Submit a structured project brief to Wasswa Stephen (PHENY) with your service requirements, timeline, and estimated budget in UGX.',
  },
]
