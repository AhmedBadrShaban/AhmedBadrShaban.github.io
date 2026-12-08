// Single source of copy for the portfolio.
// EXPERIENCE_YEARS is the one field to swap between the 2-year and 3+ year versions.
export const EXPERIENCE_YEARS = "3+";

export const site = {
  meta: {
    title: "Ahmed Badr Shaaban — Frontend Engineer & Angular Developer",
    description:
      "Ahmed Badr Shaaban is a frontend developer and software engineer in Cairo, building Angular interfaces for products that carry real data: commerce, trading, billing and compliance.",
  },
  nav: [
    { label: "Selected work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
  ],
  navCta: { label: "Start a project", href: "#contact" },
  hero: {
    eyebrow: "Frontend engineer · Angular · Cairo, Egypt",
    lines: ["Building better", "digital spaces"],
    sub: "I'm Ahmed, a web developer and frontend engineer in Cairo. I build Angular interfaces for products that carry real data: commerce, trading, billing and compliance. Clear structure, honest motion, nothing decorative for its own sake.",
    note: "I build Angular interfaces for products that carry real data: commerce, trading, billing and compliance.",
    primary: { label: "See selected work", href: "#work" },
    secondary: { label: "Download CV", href: "/Ahmed_Badr_Shaaban.pdf" },
    focus: { label: "Focus", lines: ["Clear interfaces", "for complex products"] },
    arc: "Clear by design · Precise by craft · Clear by design · Precise by craft ·",
  },
  cover: {
    eyebrow: "A frontend engineer, in one page",
    title: ["Clear by design.", "Precise by craft."],
    columns: [
      { n: "01", title: "Understand", text: "Product, data and constraints first. What the interface has to carry, and who reads it under pressure." },
      { n: "02", title: "Shape", text: "Structure, hierarchy and motion that make the next step obvious, and the boring path short." },
      { n: "03", title: "Ship", text: "Accessible components, tested flows, measured performance. It works on a phone, on a train, on a bad connection." },
    ],
  },
  approach: {
    eyebrow: "Ahmed Badr / approach",
    lines: ["A beautiful screen is", "the beginning.", "An interface that holds", "up under real data", "is the work."],
    foot: "Most screenshots show the empty state. The job is the ninety-ninth row, the failed request, the keyboard path and the loading skeleton.",
  },
  philosophy: {
    eyebrow: "How I work",
    title: ["Beyond a", "first impression."],
    steps: [
      { title: "Understand", text: "Map the flows, the data and the edge cases before a single component exists. Screens are the last thing I design." },
      { title: "Architect", text: "Angular structure a team can extend: typed services, predictable state, lazy boundaries, tests where they pay." },
      { title: "Build", text: "Accessible components with real states. Motion that explains a change instead of decorating it." },
      { title: "Measure", text: "Core Web Vitals, GA4, and the flows people actually finish. Then go back and make the slow thing fast." },
    ],
  },
  work: {
    eyebrow: "Selected work",
    title: "Work in practice",
    aside:
      "Client work and independent builds. Interfaces recreated here as concept studies.",
    projects: [
      {
        art: "art-a",
        kind: "Professional engagement",
        when: "2025 — now",
        title: "E-commerce & trading storefront",
        text: "Production Angular storefront and trading interfaces with live pricing over WebSockets and SSE, built for people watching numbers move.",
        tags: ["Angular", "TypeScript", "WebSockets", "SSE"],
      },
      {
        art: "art-b",
        kind: "Professional engagement",
        when: "Billing",
        title: "Enterprise billing dashboards",
        text: "Dashboards for Overseas Gas and Kahraba: dense billing information turned into something a non-technical operator can read and trust.",
        tags: ["Angular", "REST APIs", "Responsive UI"],
      },
      {
        art: "art-c",
        kind: "Professional engagement",
        when: "Compliance",
        title: "KYC & compliance systems",
        text: "Identity verification and compliance workflows, built on accessible components and predictable form state from first field to last.",
        tags: ["Angular", "TypeScript", "Accessibility"],
      },
      {
        art: "art-d",
        kind: "Freelance",
        when: "End to end",
        title: "Beauty clinic web application",
        text: "Designed, built and deployed independently: appointments, services and the pages that turn a search into a booking.",
        tags: ["Angular", "TypeScript", "REST APIs"],
      },
    ],
  },
  statement: {
    eyebrow: "What I actually build",
    text: "Most portfolios show screens. I build the parts that never make it into a screenshot: state, loading, errors, empty cases, keyboard paths, and the ninety-ninth data row.",
  },
  experience: {
    eyebrow: "The path so far",
    title: ["Experience &", "education"],
    rows: [
      {
        date: "Jan 2025 — Present",
        title: "Front End Developer (Angular)",
        text: "Production Angular frontends for e-commerce, trading, enterprise billing and financial compliance. REST, WebSocket and SSE integrations; SSR, analytics, accessible components and CI/CD collaboration.",
        place: "Flagship Fintech",
        href: "https://www.linkedin.com/company/flagship-fintech",
      },
      {
        date: "Jul 2022 — Sep 2022",
        title: "Angular Developer Intern",
        text: "Responsive, accessible Angular and TypeScript modules, delivered inside an Agile team.",
        place: "Link Development",
        href: "https://www.linkedin.com/company/link-development",
      },
      {
        date: "Mar 2023 — Jul 2023",
        title: "Web Design Diploma",
        text: "Intensive 120-hour program, 90% score.",
        place: "Digital Egypt Youth Program · NTI",
        href: "https://www.linkedin.com/school/national-telecommunication-institute",
      },
      {
        date: "Sep 2019 — May 2023",
        title: "B.Sc. Computer Science",
        text: "Faculty of Computers and Artificial Intelligence. Very good.",
        place: "Cairo University",
        href: "",
      },
    ],
  },
  skills: {
    eyebrow: "The toolkit",
    title: ["Skills with", "purpose"],
    items: [
      { title: "Frontend engineering", text: "Angular · TypeScript · JavaScript ES6+ · RxJS · NgRx · Angular SSR" },
      { title: "Interface craft", text: "HTML5 · CSS3 · Sass · Tailwind CSS · Zard UI · Responsive design" },
      { title: "Integration & quality", text: "REST APIs · WebSockets · SSE · Node.js · Jasmine · WCAG accessibility" },
      { title: "SEO & analytics", text: "Technical SEO · Core Web Vitals · GA4 · Google Tag Manager" },
    ],
  },
  facts: {
    eyebrow: "Built around what you need",
    items: [
      { label: "Product domains", value: "4", count: 4, text: "Commerce, trading, billing, compliance" },
      { label: "Years building", value: EXPERIENCE_YEARS, count: 3, text: "From internship to production systems" },
      { label: "Accessibility target", value: "AA", text: "WCAG is the bar, not a nice-to-have" },
      { label: "Based in", value: "Cairo", text: "Working with teams across time zones" },
    ],
  },
  closing: {
    eyebrow: "Have something in mind?",
    title: ["Let’s make the next thing", "work beautifully"],
    email: "ahmedbadrr417@gmail.com",
    whatsapp: "https://wa.me/201100486283",
    phone: "+201100486283",
    phoneLabel: "+20 110 048 6283",
    github: "https://github.com/AhmedBadrShaban",
    linkedin: "https://www.linkedin.com/in/ahmedbshaban",
    location: "Cairo, Egypt",
    role: "Frontend engineer · Angular",
    name: "Ahmed Badr",
  },
} as const;

// The previous single-object content (kept so nothing that still imports it breaks).
export const content = {
  en: {
    nav: ["Work", "About", "Experience", "Skills", "Let's talk"],
    navLabel: "Main navigation",
    homeLabel: "Ahmed Badr Shaaban, back to top",
    heroEyebrow: "Frontend Engineer · Cairo, Egypt",
    heroTitle: "Building better",
    heroEmphasis: "digital spaces.",
    heroIntro:
      "I'm Ahmed, an Angular developer creating thoughtful, fast, and accessible interfaces for real-world products and complex workflows.",
    explore: "Explore my work",
    download: "Download CV",
    profilesLabel: "Professional profiles",
    focus: "Focus",
    focusText: ["Clear interfaces", "for complex products"],
    availability: "Open to conversations",
    heroCaption: "Designing for clarity, built for people",
    focused: "Focused on",
    highlights: [
      "Angular & TypeScript",
      "Accessible interfaces",
      "SEO & Core Web Vitals",
      "GA4 & Google Tag Manager",
      "Real-time integrations",
    ],
    workEyebrow: "Selected work",
    workTitle: "Work in",
    workEmphasis: "practice.",
    workAside:
      "Client work and independent builds. Interfaces recreated here as concept studies.",
    work: [
      {
        kind: "Professional engagement",
        title: "E-commerce & trading",
        description:
          "Production Angular storefront and trading interfaces with real-time data integrations and responsive experiences.",
        tags: ["Angular", "TypeScript", "WebSockets", "SSE"],
      },
      {
        kind: "Professional engagement",
        title: "Enterprise billing dashboards",
        description:
          "Dashboard work for Overseas Gas and Kahraba, bringing complex billing information into clear, usable interfaces.",
        tags: ["Angular", "REST APIs", "Responsive UI"],
      },
      {
        kind: "Professional engagement",
        title: "KYC & compliance systems",
        description:
          "Frontend dashboards supporting identity verification and compliance workflows, with a focus on accessible components.",
        tags: ["Angular", "TypeScript", "Accessibility"],
      },
      {
        kind: "Freelance project",
        title: "Beauty clinic web application",
        description:
          "Independently designed, developed, and deployed a responsive appointment and services platform for a beauty clinic.",
        tags: ["Angular", "TypeScript", "REST APIs"],
      },
    ],
    aboutEyebrow: "A little about me",
    aboutTitle: "Curious by",
    aboutEmphasis: "nature.",
    aboutSecond: "Precise by craft.",
    aboutLead:
      "I'm a Cairo-based frontend engineer building Angular applications across e-commerce, trading, enterprise billing, and financial compliance.",
    aboutBody:
      "I work across the details that make products feel dependable: responsive layouts, accessible components, Core Web Vitals, SEO, and unit testing. I also connect frontends to REST and real-time APIs, and collaborate closely with teams through delivery.",
    getInTouch: "Get in touch",
    experienceEyebrow: "The path so far",
    experienceTitle: "Experience &",
    experienceEmphasis: "education.",
    experience: [
      {
        date: "Jan 2025 — Present",
        title: "Front End Developer (Angular)",
        description:
          "Production Angular frontends for e-commerce, trading, enterprise billing, and financial compliance. REST, WebSocket, and SSE integrations; SSR, analytics, accessible components, and CI/CD collaboration.",
        place: "Financial products",
      },
      {
        date: "Jul 2022 — Sep 2022",
        title: "Angular Developer Intern",
        description: "Built responsive, accessible Angular and TypeScript modules in an Agile team.",
        place: "Link Development",
      },
      {
        date: "Sep 2019 — May 2023",
        title: "B.Sc. Computer Science",
        description: "Faculty of Computers and Artificial Intelligence · Very Good.",
        place: "Cairo University",
      },
      {
        date: "Mar 2023 — Jul 2023",
        title: "Web Design Diploma",
        description: "Intensive 120-hour program · 90% score.",
        place: "Digital Egypt Youth Program · NTI",
      },
    ],
    skillsEyebrow: "The toolkit",
    skillsTitle: "Skills with",
    skillsEmphasis: "purpose.",
    skills: [
      { title: "Frontend engineering", text: "Angular · TypeScript · JavaScript ES6+ · RxJS · NgRx · Angular SSR" },
      { title: "Interface craft", text: "HTML5 · CSS3 · Sass · Tailwind CSS · Zard UI · Responsive design" },
      { title: "Integration & quality", text: "REST APIs · WebSockets · SSE · Node.js · Jasmine · WCAG accessibility" },
      { title: "SEO & analytics", text: "Technical SEO · Core Web Vitals · Google Analytics 4 (GA4) · Google Tag Manager" },
    ],
    contactEyebrow: "Have something in mind?",
    contactTitle: "Let's make the next thing",
    contactEmphasis: "work beautifully.",
    contactBody:
      "Based in Cairo, Egypt. Open to connecting about frontend engineering and thoughtful digital products.",
    email: "Email Ahmed",
    phone: "Phone",
    footerLocation: "Cairo, Egypt",
  },
} as const;

// Widened shape of the site copy, so a second language can satisfy the same structure.
type DeepWiden<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends readonly (infer U)[]
      ? readonly DeepWiden<U>[]
      : { -readonly [K in keyof T]: DeepWiden<T[K]> };

export type SiteCopy = DeepWiden<typeof site>;
