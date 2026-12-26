/**
 * Client testimonials. ONLY add real quotes, with the client's permission.
 * The testimonial sections stay hidden until this list has entries.
 *
 * `services` / `caseStudy` control where each quote also appears:
 * on /services/[slug] and /work/[slug] pages.
 *
 * Example:
 * {
 *   quote: "Kashan shipped our voice agent in three weeks...",
 *   name: "Jane Doe",
 *   role: "COO",
 *   company: "Acme Clinics",
 *   country: "USA",
 *   avatar: "/testimonials/jane.jpg", // optional, put the file in public/testimonials
 *   services: ["ai-voice-agents"],
 *   caseStudy: "ai-voice-receptionist",
 * }
 */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  country?: string;
  avatar?: string;
  services?: string[];
  caseStudy?: string;
};

export const TESTIMONIALS: Testimonial[] = [];
