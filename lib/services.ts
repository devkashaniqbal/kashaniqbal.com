/**
 * Services offered: edit freely. Prices are "starting at" anchors, not
 * quotes; every engagement gets a fixed scope after a call.
 *
 * Each service gets its own page at /services/[slug]. `related` lists
 * case-study slugs from lib/content.ts shown as proof on that page.
 */

export type ServiceCategory = "ai" | "build" | "specialist" | "partner";

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string; blurb: string }[] = [
  { id: "ai", label: "AI & Automation", blurb: "Agents, automations and voice AI that do real work." },
  { id: "build", label: "Product Builds", blurb: "MVPs, SaaS, mobile apps and sites, shipped to production." },
  { id: "specialist", label: "Specialist", blurb: "Design, cloud, integrations, AR and Web3." },
  { id: "partner", label: "Partnerships", blurb: "Ongoing and white-label ways to work together." },
];

export type ServiceFAQ = { question: string; answer: string };

export type Service = {
  slug: string;
  name: string;
  category: ServiceCategory;
  /** lucide icon key, mapped in components/ServiceIcon.tsx */
  icon: string;
  tagline: string;
  startingAt: string;
  timeline: string;
  description: string;
  problems: string[];
  deliverables: string[];
  goodFit: string[];
  stack: string[];
  faqs: ServiceFAQ[];
  related: string[];
  featured?: boolean;
};

export const SERVICES: Service[] = [
  /* ———————————— AI & Automation ———————————— */
  {
    slug: "ai-automation",
    name: "AI Automation",
    category: "ai",
    icon: "workflow",
    featured: true,
    tagline: "Replace a manual workflow with one that runs itself.",
    startingAt: "$1,500",
    timeline: "2–4 weeks",
    description:
      "Support triage, order routing, reporting, lead qualification: the repetitive work your team does by hand, rebuilt as a monitored automation with a human-in-the-loop fallback for anything ambiguous.",
    problems: [
      "Your team copies data between tools every day",
      "Leads or tickets sit unanswered because nobody routed them",
      "Weekly reports take someone half a day to assemble",
    ],
    deliverables: [
      "Process mapped and automated end to end",
      "Guardrails, error alerts and a fallback path, so nothing fails silently",
      "Documentation your team can actually run",
      "30 days of post-launch support",
    ],
    goodFit: [
      "You're paying someone to do the same repetitive task daily",
      "You already use tools like Shopify, HubSpot, Notion, Slack or a CRM",
      "You want it monitored, not just \"working on my machine\"",
    ],
    stack: ["n8n", "Make", "Claude / OpenAI API", "Webhooks", "Your existing tools"],
    faqs: [
      {
        question: "n8n, Make or custom code?",
        answer:
          "Whatever fits your team. n8n or Make if you want to see and tweak the flows yourself; custom code when volume, cost or reliability needs it. I'll recommend one in the proposal.",
      },
      {
        question: "What happens when the AI gets something wrong?",
        answer:
          "Every automation has confidence checks and a fallback: uncertain cases go to a human queue instead of being guessed. You get alerts if anything fails.",
      },
    ],
    related: ["meridian-ops", "flacronai"],
  },
  {
    slug: "ai-agents",
    name: "AI Agents & LLM Products",
    category: "ai",
    icon: "bot",
    featured: true,
    tagline: "An LLM feature or agent your users can actually rely on.",
    startingAt: "$2,500",
    timeline: "3–6 weeks",
    description:
      "From a prototype that works in a demo to a production agent that handles edge cases, gets evaluated before every change, and degrades safely when the model gets something wrong.",
    problems: [
      "Your AI prototype works in demos and breaks with real users",
      "Model costs are unpredictable and climbing",
      "Every prompt change quietly makes something else worse",
    ],
    deliverables: [
      "Production-grade agent or LLM feature, deployed",
      "Evals, so changes don't silently regress quality",
      "Rate limits, retries and cost controls",
      "Handover walkthrough and 30 days of support",
    ],
    goodFit: [
      "You have a working prototype that needs to survive real users",
      "You need evals, not vibes, before shipping changes",
      "You want someone who has shipped this before",
    ],
    stack: ["Claude / OpenAI API", "IBM watsonx", "Next.js", "Postgres / pgvector", "Vercel / AWS"],
    faqs: [
      {
        question: "Which model do you use?",
        answer:
          "The one that fits the job on quality, latency and cost: Claude, GPT, Gemini, watsonx or open-source. Agents are built so the model can be swapped without a rewrite.",
      },
      {
        question: "Is my data used to train models?",
        answer:
          "No. I use API tiers that don't train on your data, and can deploy on your own cloud account if you need data to stay in a specific region.",
      },
    ],
    related: ["flacronai", "flacroncv", "being-tchitaka"],
  },
  {
    slug: "ai-chatbots",
    name: "AI Chatbots & RAG",
    category: "ai",
    icon: "messages",
    featured: true,
    tagline: "A chatbot that answers from your docs, not from guesswork.",
    startingAt: "$1,200",
    timeline: "1–3 weeks",
    description:
      "A website, WhatsApp or internal chatbot trained on your knowledge base, policies and product data, with citations, handoff to a human, and a dashboard showing what people actually ask.",
    problems: [
      "Your support team answers the same 30 questions all day",
      "Staff can't find answers buried in docs and drives",
      "Visitors leave your site at night because nobody replies",
    ],
    deliverables: [
      "Chatbot trained on your documents, site and FAQs",
      "Answers with sources, plus handoff to a human or a ticket",
      "Deployed on your website, WhatsApp or Slack",
      "Conversation analytics and 30 days of tuning",
    ],
    goodFit: [
      "You have documentation, FAQs or a help center already",
      "Repeated questions are eating your team's time",
      "You need answers in more than one language",
    ],
    stack: ["Claude / OpenAI API", "pgvector / Pinecone", "WhatsApp Business API", "Next.js"],
    faqs: [
      {
        question: "What stops it from making things up?",
        answer:
          "It answers only from your indexed content, shows its sources, and says \"I don't know\" and hands off when the answer isn't there.",
      },
      {
        question: "How does it stay up to date?",
        answer:
          "Your sources re-sync on a schedule, or whenever you update a document. No retraining needed.",
      },
    ],
    related: ["dr-yasir-hospital-system", "flacroncv"],
  },
  {
    slug: "ai-voice-agents",
    name: "AI Voice Agents",
    category: "ai",
    icon: "phone",
    featured: true,
    tagline: "An AI receptionist that answers every call, 24/7.",
    startingAt: "$1,800",
    timeline: "2–4 weeks",
    description:
      "A real-time voice agent on your phone line that books appointments, qualifies leads and answers questions in a natural voice, then hands off to a human when it should. Every call is logged and summarized.",
    problems: [
      "Calls go to voicemail after hours, and those leads are gone",
      "Your front desk spends the day on routine calls",
      "You can't afford a 24/7 receptionist",
    ],
    deliverables: [
      "Voice agent on your existing or a new phone number",
      "Booking, lead capture and CRM / calendar integration",
      "Call logs, transcripts and summaries",
      "Warm transfer to a human, plus 30 days of tuning",
    ],
    goodFit: [
      "Clinics, real estate, insurance, home services, agencies",
      "You miss calls or pay for an answering service",
      "Calls follow repeatable patterns: bookings, FAQs, intake",
    ],
    stack: ["Twilio", "OpenAI Realtime API", "WebSockets", "Node.js", "Your CRM / calendar"],
    faqs: [
      {
        question: "Can I hear it before buying?",
        answer:
          "Yes. There's a live demo on this site you can talk to right now. I'll also build a quick prototype with your script before we sign off on scope.",
      },
      {
        question: "Which languages does it speak?",
        answer:
          "English plus most major languages, including Arabic and Urdu, depending on the voice model. We test your actual call scripts before launch.",
      },
    ],
    related: ["ai-voice-receptionist"],
  },
  {
    slug: "ai-consulting",
    name: "AI Consulting & Audit",
    category: "ai",
    icon: "compass",
    tagline: "Find out exactly where AI saves you money before you build anything.",
    startingAt: "$750",
    timeline: "1–2 weeks",
    description:
      "A focused audit of your operations and tools. I map where time and money go, find the AI and automation opportunities worth doing, and hand you a prioritized roadmap with effort and ROI estimates.",
    problems: [
      "Everyone says \"use AI\" but nobody knows where to start",
      "You've been pitched tools you can't evaluate",
      "You want numbers before committing a budget",
    ],
    deliverables: [
      "Workflow and tool audit with your team",
      "Prioritized list of opportunities with ROI estimates",
      "A 90-day roadmap you can run with me or anyone",
      "Recorded walkthrough call",
    ],
    goodFit: [
      "Businesses with 5 to 200 people and repetitive operations",
      "Leaders who want a plan before they spend",
      "Teams that tried AI tools and didn't see results",
    ],
    stack: ["Process mapping", "ROI modeling", "Vendor evaluation"],
    faqs: [
      {
        question: "Is the audit fee credited if we build together?",
        answer: "Yes. If you go ahead with a build from the roadmap, the audit fee is credited against it.",
      },
      {
        question: "Do I have to build with you afterwards?",
        answer: "No. The roadmap is yours, and it's written so any competent team can execute it.",
      },
    ],
    related: ["meridian-ops"],
  },

  /* ———————————— Product Builds ———————————— */
  {
    slug: "fullstack-mvp",
    name: "Full-Stack MVP",
    category: "build",
    icon: "rocket",
    featured: true,
    tagline: "A real product, built and shipped. Not a prototype.",
    startingAt: "$3,500",
    timeline: "4–8 weeks",
    description:
      "Idea to a live product with auth, billing and a dashboard your first users can actually use, built to be extended, not thrown away once it works.",
    problems: [
      "You have a validated idea and no technical co-founder",
      "A previous freelancer left you with code nobody can extend",
      "You need to launch before your runway or window closes",
    ],
    deliverables: [
      "Production web app: auth, billing and core flows",
      "Clean, typed codebase your next hire can read",
      "Deployed, monitored and ready for real users",
      "30 days of post-launch support",
    ],
    goodFit: [
      "Founders with a validated idea who need it built properly",
      "You want to keep and extend the codebase, not rebuild later",
      "You need one person who owns the whole stack",
    ],
    stack: ["Next.js", "TypeScript", "Postgres / Prisma", "Stripe", "Vercel / AWS"],
    faqs: [
      {
        question: "Do I own the code?",
        answer: "Yes. Full IP and repository ownership transfer to you on final payment.",
      },
      {
        question: "Can you help decide what goes into v1?",
        answer:
          "That's part of the job. We cut scope to the smallest version that proves the idea, then plan v2 from real usage.",
      },
    ],
    related: ["investor-panel", "flacroncv", "christconnect"],
  },
  {
    slug: "saas-development",
    name: "SaaS Development",
    category: "build",
    icon: "layers",
    featured: true,
    tagline: "Multi-tenant SaaS with subscriptions, roles and room to scale.",
    startingAt: "$6,000",
    timeline: "8–14 weeks",
    description:
      "Complete SaaS platforms: multi-tenant architecture, subscription billing, team roles, admin dashboards, usage metering and the AI features that set you apart, engineered for the users you'll have next year.",
    problems: [
      "Your MVP is buckling under paying customers",
      "Billing, roles and tenancy were bolted on and keep breaking",
      "You need enterprise features before closing bigger deals",
    ],
    deliverables: [
      "Multi-tenant app with orgs, roles and permissions",
      "Stripe subscriptions, trials, usage billing and invoices",
      "Admin console, analytics and audit logs",
      "CI/CD, monitoring and documentation",
    ],
    goodFit: [
      "Funded startups and businesses productizing a service",
      "Teams moving from MVP to a scalable platform",
      "Products that need AI built in, not bolted on",
    ],
    stack: ["Next.js", "Node.js", "Postgres", "Stripe", "AWS / Vercel", "Claude / OpenAI"],
    faqs: [
      {
        question: "Can you take over an existing SaaS codebase?",
        answer:
          "Yes. I start with a paid code audit, then we decide together whether to extend, refactor or rebuild parts of it.",
      },
      {
        question: "How do you handle security?",
        answer:
          "Tenant isolation, role-based access, encrypted secrets, audit logs and dependency scanning are part of the base build, not extras.",
      },
    ],
    related: ["flacron", "flacronai", "flacroncv"],
  },
  {
    slug: "mobile-apps",
    name: "Mobile Apps",
    category: "build",
    icon: "smartphone",
    featured: true,
    tagline: "iOS and Android from one codebase, shipped to both stores.",
    startingAt: "$4,000",
    timeline: "6–10 weeks",
    description:
      "Cross-platform mobile apps in React Native or Flutter, with subscriptions, push notifications, offline support and AI features, taken all the way through App Store and Google Play review.",
    problems: [
      "Two native teams are too expensive for your stage",
      "Your web product's users keep asking for an app",
      "App Store rejections keep blocking your launch",
    ],
    deliverables: [
      "iOS and Android apps from one codebase",
      "Auth, payments / subscriptions and push notifications",
      "Backend and admin panel if you need one",
      "Store submission and 30 days of support",
    ],
    goodFit: [
      "Consumer apps, coaching, community and marketplace products",
      "Businesses extending a web product to mobile",
      "Founders who need both platforms on one budget",
    ],
    stack: ["React Native / Expo", "Flutter", "Firebase", "Supabase", "Stripe / RevenueCat"],
    faqs: [
      {
        question: "React Native or Flutter?",
        answer:
          "Both work well. I usually pick React Native when you also have a web app (shared code and team), and Flutter for highly custom UI. I'll recommend one for your case.",
      },
      {
        question: "Do you handle App Store submission?",
        answer: "Yes: store listings, screenshots, review notes and fixing anything reviewers flag.",
      },
    ],
    related: ["being-tchitaka", "christconnect"],
  },
  {
    slug: "websites",
    name: "Websites & Landing Pages",
    category: "build",
    icon: "globe",
    tagline: "A high-end site that looks the part and converts.",
    startingAt: "$1,200",
    timeline: "1–3 weeks",
    description:
      "Fast, animated, SEO-ready marketing sites and landing pages in Next.js, like the one you're on. Built to load fast, rank, and turn visitors into booked calls.",
    problems: [
      "Your site looks dated next to your competitors",
      "Traffic arrives but nobody books or buys",
      "Every small change needs a developer",
    ],
    deliverables: [
      "Custom design and build, mobile-first",
      "Motion, 3D or interactive hero if it suits your brand",
      "Technical SEO, analytics and lead forms wired up",
      "CMS so your team can edit content",
    ],
    goodFit: [
      "Agencies, consultants, startups and premium service businesses",
      "Product launches that need a landing page fast",
      "Brands that want to look bigger than they are",
    ],
    stack: ["Next.js", "Tailwind", "Framer Motion / GSAP", "Three.js", "Sanity / MDX"],
    faqs: [
      {
        question: "Do you write the copy?",
        answer:
          "I'll structure the page and draft copy from a short brief. Final wording is reviewed with you, since you know your customers best.",
      },
      {
        question: "Can I edit the site myself?",
        answer: "Yes. Content lives in a CMS or simple files, and you get a walkthrough on how to update it.",
      },
    ],
    related: ["flacron", "christconnect"],
  },
  {
    slug: "shopify-ecommerce",
    name: "Shopify & E-commerce",
    category: "build",
    icon: "bag",
    tagline: "Stores, custom apps and automations that lift revenue.",
    startingAt: "$1,000",
    timeline: "1–4 weeks",
    description:
      "Shopify store builds, theme customization, custom apps and back-office automation: order routing, inventory alerts, support triage and reporting that writes itself.",
    problems: [
      "Your theme is slow and conversion is flat",
      "Order, inventory and support work is all manual",
      "Off-the-shelf apps don't do what you need",
    ],
    deliverables: [
      "Store build or redesign, speed-optimized",
      "Custom Shopify app or theme features",
      "Order, inventory and support automations",
      "Analytics and conversion tracking",
    ],
    goodFit: [
      "DTC brands doing $10k to $1M+ per month",
      "Stores outgrowing manual operations",
      "Brands that need features no app offers",
    ],
    stack: ["Shopify", "Liquid", "Shopify Functions", "n8n", "Claude API"],
    faqs: [
      {
        question: "Can you work on my existing store?",
        answer: "Yes. Most work is improving live stores without downtime, using a duplicate theme for staging.",
      },
      {
        question: "Other platforms besides Shopify?",
        answer: "WooCommerce and headless commerce too. Shopify is the most common.",
      },
    ],
    related: ["meridian-ops"],
  },
  {
    slug: "dashboards-crms",
    name: "Custom Dashboards & CRMs",
    category: "build",
    icon: "dashboard",
    tagline: "Internal tools built around how your business actually runs.",
    startingAt: "$2,500",
    timeline: "3–6 weeks",
    description:
      "Admin panels, CRMs, operations dashboards and portals, built around your workflow instead of forcing your team into someone else's, with the AI assistant and automations built in.",
    problems: [
      "Your business runs on spreadsheets and WhatsApp",
      "Off-the-shelf CRMs cost a fortune and fit badly",
      "Nobody has one view of what's happening",
    ],
    deliverables: [
      "Custom dashboard, CRM or portal",
      "Roles and permissions for your team",
      "Reports, exports and integrations",
      "Training session and 30 days of support",
    ],
    goodFit: [
      "Clinics, agencies, real estate, logistics and finance teams",
      "Operations outgrowing spreadsheets",
      "Businesses paying for 5 tools that should be 1",
    ],
    stack: ["Next.js", "Postgres", "Prisma", "Charts", "AI assistant"],
    faqs: [
      {
        question: "Can you import our existing data?",
        answer: "Yes. Spreadsheets, old systems and CRMs can be migrated and cleaned as part of the build.",
      },
      {
        question: "Hosted where?",
        answer: "On your own cloud account or a managed host. You own it either way.",
      },
    ],
    related: ["dr-yasir-hospital-system", "investor-panel"],
  },
  {
    slug: "legacy-modernization",
    name: "Legacy App Modernization",
    category: "build",
    icon: "refresh",
    tagline: "Move off the old stack without stopping the business.",
    startingAt: "$3,000",
    timeline: "4–10 weeks",
    description:
      "Old PHP, WordPress, jQuery or monolithic apps rebuilt on a modern stack, migrated piece by piece so the business never goes offline, with data migrated and nothing lost.",
    problems: [
      "Your app is slow, insecure and nobody wants to touch it",
      "The original developer is gone",
      "Every new feature takes weeks",
    ],
    deliverables: [
      "Code and architecture audit",
      "Incremental migration plan, no big-bang rewrite",
      "Modern rebuild with data migration",
      "Tests and documentation going forward",
    ],
    goodFit: [
      "Businesses running on 5+ year old custom software",
      "WordPress sites that outgrew plugins",
      "Teams blocked by tech debt",
    ],
    stack: ["Next.js", "Node.js", "Postgres", "Docker", "PHP / WordPress"],
    faqs: [
      {
        question: "Will we have downtime?",
        answer:
          "The goal is none. Old and new run side by side and traffic moves over feature by feature.",
      },
      {
        question: "What if the old code has no documentation?",
        answer: "Common. The audit phase documents what it actually does before anything changes.",
      },
    ],
    related: [],
  },

  /* ———————————— Specialist ———————————— */
  {
    slug: "ui-ux-design",
    name: "UI/UX & Product Design",
    category: "specialist",
    icon: "pen",
    tagline: "Interfaces people understand on the first try.",
    startingAt: "$800",
    timeline: "1–3 weeks",
    description:
      "Product design in Figma, from user flows and wireframes to polished UI and a design system, designed by someone who also builds it, so it's realistic to ship.",
    problems: [
      "Users get lost in your product",
      "Your app looks inconsistent screen to screen",
      "Developers keep guessing what the design meant",
    ],
    deliverables: [
      "User flows and wireframes",
      "High-fidelity UI in Figma",
      "Design system with components",
      "Clickable prototype and dev handoff",
    ],
    goodFit: [
      "Startups before or alongside a build",
      "Products with a usability or conversion problem",
      "Teams that need a design system",
    ],
    stack: ["Figma", "Design systems", "Prototyping"],
    faqs: [
      {
        question: "Design only, or design and build?",
        answer: "Either. Design-only is fine; combining it with a build saves time and handoff cost.",
      },
      {
        question: "How many revisions?",
        answer: "Two structured revision rounds per stage are included, which covers almost every project.",
      },
    ],
    related: ["christconnect", "being-tchitaka"],
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    category: "specialist",
    icon: "cloud",
    tagline: "Deploys that don't scare you and bills that make sense.",
    startingAt: "$900",
    timeline: "1–3 weeks",
    description:
      "AWS, GCP, IBM Cloud and Vercel setup, CI/CD pipelines, monitoring, backups and cost optimization, so you ship daily without fear and stop paying for idle servers.",
    problems: [
      "Deploying is manual, risky and done by one person",
      "Your cloud bill keeps growing and nobody knows why",
      "You find out about outages from customers",
    ],
    deliverables: [
      "Infrastructure as code and CI/CD pipelines",
      "Monitoring, alerts and backups",
      "Cost review with concrete savings",
      "Runbook documentation",
    ],
    goodFit: [
      "Products with real users and no dedicated DevOps",
      "Teams with a high or unpredictable cloud bill",
      "Apps preparing for a traffic spike or launch",
    ],
    stack: ["AWS", "IBM Cloud", "Vercel", "Docker", "GitHub Actions", "Terraform"],
    faqs: [
      {
        question: "Can you cut our cloud bill?",
        answer: "Usually, yes. The review shows exactly where money goes before anything changes.",
      },
      {
        question: "Do you offer ongoing monitoring?",
        answer: "Yes, through the monthly retainer.",
      },
    ],
    related: ["flacron-ar", "investor-panel"],
  },
  {
    slug: "api-integrations",
    name: "API & Integrations",
    category: "specialist",
    icon: "plug",
    tagline: "Make your tools talk to each other properly.",
    startingAt: "$700",
    timeline: "1–3 weeks",
    description:
      "Payments, telephony, CRMs, ERPs and third-party APIs connected reliably, with retries, webhooks, logging and alerts, so data stays in sync without anyone checking.",
    problems: [
      "Data is out of sync between your systems",
      "A key integration breaks and nobody notices for days",
      "You need a public API for partners or customers",
    ],
    deliverables: [
      "Integration or custom API built and deployed",
      "Webhooks, retries and error alerts",
      "API documentation",
      "30 days of support",
    ],
    goodFit: [
      "Businesses using Stripe, Twilio, HubSpot, Salesforce, QuickBooks and similar",
      "Products that need a partner API",
      "Teams fighting flaky Zapier chains",
    ],
    stack: ["Stripe", "Twilio", "HubSpot / Salesforce", "REST / GraphQL", "Webhooks"],
    faqs: [
      {
        question: "Can you integrate an API with poor documentation?",
        answer: "Yes. It happens a lot. I'll test against it and document what it really does.",
      },
      {
        question: "Who maintains it afterwards?",
        answer: "You can, with the docs provided, or I can through the monthly retainer.",
      },
    ],
    related: ["ai-voice-receptionist", "being-tchitaka", "flacron-ar"],
  },
  {
    slug: "ar-3d",
    name: "AR / 3D & Immersive",
    category: "specialist",
    icon: "box",
    tagline: "Augmented reality and 3D that solve real problems.",
    startingAt: "$5,000",
    timeline: "6–12 weeks",
    description:
      "AR measurement and inspection tools, 3D product viewers and interactive web experiences, built for real business use cases like field inspection, product visualization and training.",
    problems: [
      "Field teams spend hours on manual measurements and reports",
      "Customers can't picture your product before buying",
      "Training and onboarding is hard to do remotely",
    ],
    deliverables: [
      "AR or 3D experience on web or mobile",
      "Computer-vision features where needed",
      "Reports, exports and integrations",
      "Deployment and 30 days of support",
    ],
    goodFit: [
      "Insurance, property, construction and inspection businesses",
      "E-commerce with visual or configurable products",
      "Training and education platforms",
    ],
    stack: ["ARKit / ARCore", "WebXR", "Three.js", "Computer vision", "IBM Cloud"],
    faqs: [
      {
        question: "Does it need a special device?",
        answer: "No. Modern iPhones and Android phones, or the browser for web 3D.",
      },
      {
        question: "Have you shipped AR in production?",
        answer: "Yes. Flacron AR is an IBM Cloud catalog-listed AR inspection platform. See the case study.",
      },
    ],
    related: ["flacron-ar"],
  },
  {
    slug: "web3-blockchain",
    name: "Web3 & Blockchain",
    category: "specialist",
    icon: "blocks",
    tagline: "Smart contracts and dApps, built carefully.",
    startingAt: "$3,000",
    timeline: "4–8 weeks",
    description:
      "Smart contracts, dApps, token-gated platforms and wallet integrations, with tested contracts and a clean web front end that normal users can actually use.",
    problems: [
      "You need a dApp front end that doesn't scare users",
      "Contracts need tests before real money touches them",
      "Wallet and payment flows are confusing",
    ],
    deliverables: [
      "Smart contracts with test coverage",
      "Web front end with wallet connection",
      "Testnet deployment, then mainnet",
      "Documentation and handover",
    ],
    goodFit: [
      "Token-gated communities and membership platforms",
      "NFT, loyalty and on-chain record use cases",
      "Teams adding crypto payments",
    ],
    stack: ["Solidity", "Hardhat / Foundry", "Ethers / Viem", "Next.js", "EVM chains"],
    faqs: [
      {
        question: "Do you do security audits?",
        answer:
          "I write tested contracts and follow standard security patterns. For contracts holding significant funds, I recommend an independent audit firm as well, and I'll help prepare for it.",
      },
      {
        question: "Which chains?",
        answer: "Ethereum and EVM chains like Polygon, Base and Arbitrum.",
      },
    ],
    related: [],
  },

  /* ———————————— Partnerships ———————————— */
  {
    slug: "retainer",
    name: "Monthly Retainer",
    category: "partner",
    icon: "handshake",
    featured: true,
    tagline: "Keep shipping, without hiring full-time.",
    startingAt: "$800/mo",
    timeline: "Monthly, cancel anytime",
    description:
      "For products and automations already in production: new features, fixes and the occasional 2am incident, on a monthly retainer instead of a per-project quote.",
    problems: [
      "You need ongoing dev but not a full-time hire",
      "Small fixes wait weeks because nobody owns them",
      "Your product has no one watching it in production",
    ],
    deliverables: [
      "A fixed monthly block of build time",
      "Priority response on production issues",
      "Monthly async update on what shipped",
      "Monitoring of your live systems",
    ],
    goodFit: [
      "You already have something live that needs to keep evolving",
      "You want one accountable person, not a rotating team",
      "Post-launch clients from any other service",
    ],
    stack: ["Whatever you already run"],
    faqs: [
      {
        question: "Do unused hours roll over?",
        answer: "Up to one month of unused time rolls over, so a quiet month isn't wasted.",
      },
      {
        question: "Is there a minimum term?",
        answer: "No. It's month to month, cancel any time.",
      },
    ],
    related: ["flacron", "flacronai"],
  },
  {
    slug: "white-label",
    name: "White-Label for Agencies",
    category: "partner",
    icon: "users",
    tagline: "Your brand on the front, my engineering behind it.",
    startingAt: "$30/hr",
    timeline: "Per project or ongoing",
    description:
      "For agencies that sell AI, web and app projects but need reliable senior engineering behind them. I work under your brand, in your tools and process, under NDA, and never contact your clients directly.",
    problems: [
      "You're turning down AI and dev projects you can't deliver",
      "Freelancers miss deadlines and make you look bad",
      "Hiring in-house for spiky demand doesn't make sense",
    ],
    deliverables: [
      "Senior AI and full-stack delivery under your brand",
      "Works in your Slack, Jira or ClickUp and your process",
      "Strict NDA and no client contact unless you want it",
      "Clean handover docs for your team",
    ],
    goodFit: [
      "Marketing, design and dev agencies in the US, UK, EU and Gulf",
      "Agencies adding AI services to their offer",
      "Studios with more work than engineers",
    ],
    stack: ["Everything on this page"],
    faqs: [
      {
        question: "Will you ever approach our clients?",
        answer: "Never. A non-solicitation clause is part of every white-label agreement.",
      },
      {
        question: "Hourly or fixed price?",
        answer: "Either. Hourly for ongoing support, fixed price per project so you can mark it up with certainty.",
      },
    ],
    related: [],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const PROCESS = [
  {
    step: "01",
    title: "Discovery call",
    body: "A 20–30 min call — free, no pitch. We figure out if this is a fit and what \"done\" looks like.",
  },
  {
    step: "02",
    title: "Fixed-scope proposal",
    body: "A short written scope, timeline and price. You know the number before anything starts.",
  },
  {
    step: "03",
    title: "Build, in the open",
    body: "Regular async updates — no radio silence for three weeks. You see progress as it happens.",
  },
  {
    step: "04",
    title: "Launch & support",
    body: "Shipped to production, with a support window included to catch anything real usage surfaces.",
  },
];

export const SERVICE_FAQS = [
  {
    question: "Do you work with clients outside Pakistan?",
    answer:
      "Yes — most of my client work is international. I overlap with US and EU business hours for calls, and all communication happens async by default so timezones rarely block progress.",
  },
  {
    question: "How do payments work?",
    answer:
      "I invoice via Stripe or Wise, in USD. Larger projects are split into milestones — typically 50% upfront, 50% on delivery — so neither side is exposed on a long build.",
  },
  {
    question: "Do you sign contracts and NDAs?",
    answer:
      "Always. Every project starts with a written scope of work, and I'll sign your NDA or use my standard contract — whichever you prefer.",
  },
  {
    question: "What if my project doesn't fit any package?",
    answer:
      "Most real projects are a mix. Book a call, describe what you need, and I'll scope it properly rather than force it into a template.",
  },
];
