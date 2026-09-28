export type Ebook = {
  slug: string;
  title: string;
  description: string;
  pages: number;
  price: string;
  href: string;
};

/** Placeholder entries — swap in real titles, descriptions, and links. */
export const EBOOKS: Ebook[] = [
  {
    slug: "shipping-ai-agents",
    title: "Shipping AI Agents",
    description:
      "A field guide to taking an LLM agent from prototype to production — evals, guardrails, and the failures nobody warns you about.",
    pages: 86,
    price: "$29",
    href: "#",
  },
  {
    slug: "automation-playbook",
    title: "The Automation Playbook",
    description:
      "40 automation blueprints for six- and seven-figure businesses, with the exact triggers, tools, and edge cases for each.",
    pages: 64,
    price: "$19",
    href: "#",
  },
];

export function getEbookBySlug(slug: string): Ebook | undefined {
  return EBOOKS.find((e) => e.slug === slug);
}
