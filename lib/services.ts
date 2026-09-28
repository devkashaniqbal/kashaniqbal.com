/**
 * Services offered — edit freely. Prices are "starting at" anchors, not
 * quotes; every engagement gets a fixed scope after a call.
 */

export type Service = {
  slug: string;
  name: string;
  tagline: string;
  startingAt: string;
  timeline: string;
  description: string;
  deliverables: string[];
  goodFit: string[];
  stack: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "ai-automation",
    name: "AI Automation Build",
    tagline: "Replace a manual workflow with one that runs itself.",
    startingAt: "$1,500",
    timeline: "2–4 weeks",
    description:
      "Support triage, order routing, reporting, lead qualification — the repetitive work your team does by hand, rebuilt as a monitored automation with a human-in-the-loop fallback for anything ambiguous.",
    deliverables: [
      "Process mapped and automated end-to-end",
      "Guardrails, error alerts and a fallback path — nothing fails silently",
      "Documentation your team can actually run",
      "30 days of post-launch support",
    ],
    goodFit: [
      "You're paying someone to do the same repetitive task daily",
      "You already use tools like Shopify, Notion, Slack, or a CRM",
      "You want it monitored, not just \"working on my machine\"",
    ],
    stack: ["n8n", "Claude / OpenAI API", "Webhooks", "Your existing tools"],
  },
  {
    slug: "ai-product",
    name: "AI Product & Agents",
    tagline: "An LLM feature or agent your users can actually rely on.",
    startingAt: "$2,500",
    timeline: "3–6 weeks",
    description:
      "From a prototype that works in a demo to a production agent that handles edge cases, gets evaluated before every change, and degrades safely when the model gets something wrong.",
    deliverables: [
      "Production-grade agent or LLM feature, deployed",
      "Evals so changes don't silently regress quality",
      "Rate limits, retries and cost controls",
      "Handover walkthrough + 30 days of support",
    ],
    goodFit: [
      "You have a working prototype that needs to survive real users",
      "You need evals, not vibes, before shipping changes",
      "You want someone who's shipped this before, not learning on your dime",
    ],
    stack: ["Next.js", "Claude / OpenAI API", "Postgres", "Vercel / AWS"],
  },
  {
    slug: "fullstack-mvp",
    name: "Full-Stack MVP",
    tagline: "A real product, built and shipped — not a prototype.",
    startingAt: "$3,500",
    timeline: "4–8 weeks",
    description:
      "Idea to a live product with auth, billing, and a dashboard your first users can actually use — built to be extended, not thrown away once it works.",
    deliverables: [
      "Production Next.js app — auth, billing, core flows",
      "Clean, typed codebase your next hire can read",
      "Deployed, monitored, and ready for real users",
      "30 days of post-launch support",
    ],
    goodFit: [
      "You have a validated idea and need it built properly",
      "You'll want to keep and extend the codebase, not rebuild later",
      "You need one person who owns the whole stack",
    ],
    stack: ["Next.js", "TypeScript", "Postgres / Prisma", "Stripe"],
  },
  {
    slug: "retainer",
    name: "Ongoing Partner",
    tagline: "Keep shipping, without hiring full-time.",
    startingAt: "$800/mo",
    timeline: "Monthly, cancel anytime",
    description:
      "For products and automations already in production — new features, fixes, and the occasional 2am incident, on a monthly retainer instead of a per-project quote.",
    deliverables: [
      "A fixed monthly block of build time",
      "Priority response on production issues",
      "Monthly async update on what shipped",
    ],
    goodFit: [
      "You already have something live that needs to keep evolving",
      "You want one accountable person, not a rotating agency team",
    ],
    stack: ["Whatever you already run"],
  },
];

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
