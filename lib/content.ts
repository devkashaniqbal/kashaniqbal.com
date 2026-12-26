/**
 * All homepage content lives here — swap mock entries for real data
 * before launch without touching any component.
 */

export type Product = {
  name: string;
  kind: "Template" | "Prompt Pack" | "System" | "Starter Kit";
  line: string;
  price: string;
};

export const PRODUCTS: Product[] = [
  {
    name: "Velocity",
    kind: "Template",
    line: "Next.js SaaS starter — auth, billing, and dashboard in a weekend",
    price: "$129",
  },
  {
    name: "The Prompt Vault",
    kind: "Prompt Pack",
    line: "1,200 engineered prompts for developers who ship",
    price: "$49",
  },
  {
    name: "AgentKit",
    kind: "Starter Kit",
    line: "Production AI agent boilerplate with evals and guardrails",
    price: "$179",
  },
  {
    name: "FlowOps",
    kind: "System",
    line: "40 business automation blueprints, ready to deploy",
    price: "$89",
  },
  {
    name: "Storefront OS",
    kind: "Template",
    line: "Shopify theme with a built-in automation suite",
    price: "$149",
  },
  {
    name: "Creator Ledger",
    kind: "System",
    line: "The Notion OS that runs my entire content business",
    price: "$39",
  },
];

export type CaseStudy = {
  slug: string;
  index: string;
  name: string;
  category: string;
  metric: string;
  metricLabel: string;
  description: string;
  stack: string[];
  image?: string;
  url?: string;
  highlights?: string[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "flacron",
    index: "01",
    name: "Flacron",
    category: "SaaS Platform",
    metric: "40K",
    metricLabel: "monthly users in six months",
    description:
      "An AI content platform taken from blank repo to 40,000 monthly users. Architecture, product, and growth loops — designed and shipped solo.",
    stack: ["Next.js", "OpenAI", "Postgres", "Stripe"],
    image: "/work/flacron.jpg",
    url: "https://www.flacronenterprises.com",
  },
  {
    slug: "flacron-ar",
    index: "02",
    name: "Flacron AR",
    category: "PropTech / Insurance SaaS · Client work",
    metric: "IBM Catalog",
    metricLabel: "partner-listed AR property inspection platform",
    description:
      "An AR field-inspection tool built for Flacron Enterprises. Walk a damaged property once with a phone camera — Flacron AR measures the room, classifies damage with computer vision, and compiles an audit-ready scope-of-work report before you leave the driveway.",
    stack: ["AR / Computer Vision", "IBM Cloud", "Insurance"],
    image: "/work/flacronar.jpg",
    url: "https://flacronar.com",
    highlights: [
      "AR room scanning with live dimension measurement",
      "Computer-vision damage classification with confidence scoring",
      "Audit-ready scope-of-work report, compliant with IICRC S500 standards",
      "IBM Cloud catalog partner, with NOAA/NWS radar and SAM.gov integrations",
    ],
  },
  {
    slug: "flacronai",
    index: "03",
    name: "FlacronAI",
    category: "Insurance SaaS · Client work",
    metric: "60 sec",
    metricLabel: "to generate a carrier-compliant inspection report",
    description:
      "Built for Flacron Enterprises — a SaaS platform that automates insurance claim documentation. Adjusters upload damage photos and claim metadata and get a fully formatted, carrier-compliant inspection report back, powered by IBM WatsonX AI with GPT-4 Vision as fallback.",
    stack: ["IBM WatsonX", "GPT-4 Vision", "Node.js", "React"],
    image: "/work/flacronai.jpg",
    url: "https://flacronai.com",
    highlights: [
      "Organizes claim details, field notes, and damage photos into a structured draft",
      "Adjuster reviews, edits, and approves every report before final use",
      "5 free reports a month, PDF and DOC export, no credit card required",
    ],
  },
  {
    slug: "flacroncv",
    index: "04",
    name: "FlacronCV",
    category: "Career Tech · Client work",
    metric: "AI CV",
    metricLabel: "ATS-optimized resumes and cover letters",
    description:
      "An AI-powered resume and cover letter builder that helps job seekers create ATS-optimized CVs, apply faster, and stand out to recruiters worldwide.",
    stack: ["Next.js", "OpenAI", "TypeScript"],
    image: "/work/flacroncv.jpg",
    url: "https://flacroncv.com",
    highlights: [
      "Built-in ATS score checker, 94/100 and up on a well-built CV",
      "AI suggestions for wording, structure, and gaps in experience",
      "Free to start, no card required, PDF and DOCX export",
    ],
  },
  {
    slug: "being-tchitaka",
    index: "05",
    name: "Being Tchitaka",
    category: "Mobile App · Client work",
    metric: "2 Apps",
    metricLabel: "iOS and Android, with AI coaching built in",
    description:
      "A personal-growth mobile app — Flutter front end, Firebase backend, IBM watsonx.ai for real-time coaching, Stripe for subscriptions, and Calendly for 1-on-1 booking.",
    stack: ["Flutter", "Firebase", "watsonx.ai", "Stripe"],
    image: "/work/being-tchitaka.jpg",
    url: "https://beingtchitakaos.com",
    highlights: [
      "60-second daily check-ins with AI coaching and calm sessions",
      "Structured programs with day-by-day streak tracking",
      "Free forever plan, no credit card needed to start",
    ],
  },
  {
    slug: "christconnect",
    index: "06",
    name: "ChristConnect",
    category: "Faith Tech / Social App · Client work",
    metric: "5-in-1",
    metricLabel: "Bible, prayer, community, dating, and church discovery in one app",
    description:
      "A single app for how Christians actually practice their faith day to day — Scripture reading, guided prayer, church discovery, community, and faith-based dating in one place.",
    stack: ["Web App", "AI-Assisted Matching", "Multi-language (EN/FR)"],
    image: "/work/christconnect.jpg",
    url: "https://christconnecte.com",
    highlights: [
      "Verified church discovery with distance and status shown inline",
      "Daily verse, prayer wall, and streak-based devotion tracking",
      "Free forever plan, English and French localization",
    ],
  },
  {
    slug: "investor-panel",
    index: "07",
    name: "Investor Panel",
    category: "Marketplace",
    metric: "$2.1M",
    metricLabel: "in listed deal flow",
    description:
      "A two-sided marketplace connecting founders with investors — verified listings, secure data rooms, and automated matching.",
    stack: ["Next.js", "TypeScript", "Prisma", "AWS"],
  },
  {
    slug: "meridian-ops",
    index: "08",
    name: "Meridian Ops",
    category: "Automation",
    metric: "31 hrs",
    metricLabel: "saved weekly for a 7-figure brand",
    description:
      "A full automation layer for an e-commerce operation — order routing, support triage, inventory alerts, and weekly reporting that writes itself.",
    stack: ["n8n", "Shopify", "Claude API", "Sheets"],
  },
  {
    slug: "ai-voice-receptionist",
    index: "09",
    name: "AI Voice Receptionist",
    category: "Voice AI · Client work",
    metric: "24/7",
    metricLabel: "answering inbound calls with a live AI voice agent",
    description:
      "Built for Flacron Enterprises — a voice AI receptionist that answers inbound calls, holds a real-time spoken conversation over the OpenAI Realtime API, and bridges the call through Twilio. Every conversation is logged, with a clean handoff to a human when the caller needs one.",
    stack: ["Twilio", "OpenAI Realtime API", "WebSockets", "Node.js"],
  },
  {
    slug: "dr-yasir-hospital-system",
    index: "10",
    name: "Dr. Yasir Hospital System",
    category: "Healthcare SaaS · Client work",
    metric: "6-in-1",
    metricLabel: "dashboard, patients, appointments, billing, attendance, expenses",
    description:
      "A full hospital operations system built for Dr. Yasir's practice — patient records, appointment scheduling, billing, staff attendance and expense tracking, plus a built-in AI medical assistant, all in one dashboard.",
    stack: ["JavaScript", "AI Assistant", "Vercel"],
  },
];

/**
 * Projects not built yet, shown on the homepage as "In progress" (never as shipped work).
 * When one ships, move it into CASE_STUDIES with a real screenshot and a real metric.
 */
export type UpcomingProject = {
  name: string;
  category: string;
  description: string;
  stack: string[];
};

export const UPCOMING_PROJECTS: UpcomingProject[] = [
  {
    name: "Support Brain",
    category: "AI Chatbot · RAG",
    description:
      "A support chatbot trained on a company's docs, FAQs and past tickets. It answers with cited sources and hands off to a human when unsure.",
    stack: ["Next.js", "Vector DB", "Claude API"],
  },
  {
    name: "WhatsApp Booking Agent",
    category: "AI Agent · Local business",
    description:
      "Lets clinics and salons take bookings, reschedules and reminders over WhatsApp, synced to their calendar, with no front-desk staff needed.",
    stack: ["WhatsApp Cloud API", "Google Calendar", "Node.js"],
  },
  {
    name: "Lead Qualifier CRM",
    category: "Automation · Real estate",
    description:
      "Scores and replies to inbound leads within a minute, then shows the pipeline in a live CRM dashboard.",
    stack: ["n8n", "Postgres", "Next.js"],
  },
  {
    name: "Invoice Autopilot",
    category: "Document AI · Finance ops",
    description:
      "Reads invoices and receipts from email, extracts line items, flags anomalies and pushes clean entries to the accounting software.",
    stack: ["Vision AI", "Gmail API", "QuickBooks / Xero"],
  },
  {
    name: "Shopify AI Concierge",
    category: "E-commerce · Shopify",
    description:
      "A storefront assistant that recommends products, answers sizing and shipping questions, and recovers abandoned carts.",
    stack: ["Shopify", "Liquid", "Claude API"],
  },
  {
    name: "Ask-Your-Data Dashboard",
    category: "Dashboards · Analytics",
    description:
      "A business dashboard where owners can ask a question in plain English and get the chart back.",
    stack: ["Next.js", "SQL", "Charts"],
  },
];

export const STATUS_SITES: { name: string; url: string }[] = [
  { name: "Flacron", url: "https://www.flacronenterprises.com" },
  { name: "Flacron AR", url: "https://flacronar.com" },
  { name: "FlacronAI", url: "https://flacronai.com" },
  { name: "FlacronCV", url: "https://flacroncv.com" },
  { name: "Being Tchitaka", url: "https://beingtchitakaos.com" },
  { name: "ChristConnect", url: "https://christconnecte.com" },
];

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
};

export const RESULTS: Stat[] = [
  { value: 12400, suffix: "+", label: "hours automated for clients" },
  { value: 40000, suffix: "+", label: "monthly users across shipped products" },
  { value: 6, suffix: "+", label: "years shipping in production" },
  { value: 3, label: "digital products live" },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  featured?: boolean;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Kashan rebuilt our support triage in about two weeks. It's been running unattended for months and it's caught things our old process missed constantly.",
    name: "Sarah Mitchell",
    role: "Founder, ParseLabs",
    featured: true,
  },
  {
    quote:
      "He's the rare engineer who tells you when your idea is wrong before he starts building it. Saved us months.",
    name: "Daniel Okafor",
    role: "Operations Lead, e-commerce brand",
  },
  {
    quote:
      "The AgentKit boilerplate had guardrails and evals I hadn't even thought to ask for. Clearly built from having been burned before.",
    name: "Priya Raghavan",
    role: "Full-Stack Developer",
  },
  {
    quote:
      "Storefront OS took our store from something we babysat daily to something we check once a week.",
    name: "Marcus Webb",
    role: "E-commerce Founder",
    featured: true,
  },
  {
    quote:
      "The Prompt Vault is embarrassing value. Half my workflow is built on it.",
    name: "Elena Sokolova",
    role: "Product Engineer",
  },
];

export type FAQ = {
  question: string;
  answer: string;
};

export const FAQS: FAQ[] = [
  {
    question: "What do you actually work on?",
    answer:
      "AI systems, automation, and full-stack products — mostly for early-stage teams that need something built and shipped, not just prototyped. Everything on this site is something I've built myself or for a client.",
  },
  {
    question: "Are you available for freelance or consulting work?",
    answer:
      "Selectively. I take on a small number of AI and automation engagements at a time. Reach out through the contact section and tell me what you're building.",
  },
  {
    question: "How do payments and contracts work?",
    answer:
      "I invoice via Stripe or Wise, in USD. Larger projects are split into milestones, and every project starts with a written scope of work — I'll sign your NDA or use my standard contract, whichever you prefer.",
  },
  {
    question: "Can I read about what you're building?",
    answer:
      "That's what the writing section is for — build logs, postmortems, and notes on whatever shipped or broke recently. No content calendar, just what's actually happening.",
  },
  {
    question: "What's the best way to reach you?",
    answer:
      "Email, or any of the socials linked in the footer. I read everything myself.",
  },
];

export const ABOUT = {
  name: "Kashan Iqbal",
  title: "AI Engineer · Full-Stack Developer",
  /** Drop your portrait into /public (e.g. /portrait.jpg) and set the
   *  path here — the placeholder plate swaps out automatically. */
  portrait: "/portrait.png" as string | null,
  line: "I build AI products, automation systems, and full-stack apps — and write about what actually happens when they go into production.",
  inclusions: [
    "Direct access — I answer my own email",
    "Open-source work on GitHub",
    "Build logs and postmortems, written weekly-ish",
    "Selective freelance & consulting availability",
  ],
  stats: [
    { value: "6+ yrs", label: "shipping in production" },
    { value: "3", label: "products live" },
    { value: "40K+", label: "monthly users across projects" },
  ],
};

export type PressFeature = {
  outlet: string;
  headline: string;
  image: string;
  width: number;
  height: number;
  href: string;
};

export const PRESS: PressFeature[] = [
  {
    outlet: "Aspire Pakistan",
    headline:
      "A Young Full-Stack Developer, Tech Innovator Driving AI & Blockchain Excellence.",
    image: "/press/aspire-pakistan-feature.jpg",
    width: 1440,
    height: 1734,
    href: "https://www.aspirepakistan.pk",
  },
  {
    outlet: "Pakistan Naama",
    headline:
      "A Young Full-Stack Developer, Tech Innovator Driving AI & Blockchain Excellence.",
    image: "/press/pakistan-naama-feature.webp",
    width: 480,
    height: 567,
    href: "https://pakistannaama.com",
  },
];

export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/whynot.kashan" },
  { label: "X / Twitter", href: "https://x.com/mkashaniqbaldev" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kashan-zafar-2b4909397" },
  { label: "GitHub", href: "https://github.com/devkashaniqbal" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61589595670215" },
  { label: "Medium", href: "https://medium.com/@kashaniqbal" },
  { label: "YouTube", href: "https://www.youtube.com/@devkashaniqbal" },
];
