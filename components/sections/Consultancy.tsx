"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CASE_STUDIES, PRESS } from "@/lib/content";
import { SERVICES, PROCESS } from "@/lib/services";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const WRAP = "mx-auto w-full max-w-[1120px] px-6 sm:px-10 lg:px-16";

const STATS = [
  { value: "12,400+", label: "hours automated for clients" },
  { value: "40,000+", label: "monthly users across shipped products" },
  { value: "6+", label: "years shipping in production" },
];

/* ————————————————————— hero ————————————————————— */

export function HomeHero() {
  return (
    <section className="relative bg-paper pb-20 pt-40 sm:pb-28 sm:pt-48">
      <div className={WRAP}>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.1fr_0.7fr]">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="font-display text-[clamp(2.4rem,5vw,4.1rem)] font-medium leading-[1.05] tracking-[-0.02em] text-charcoal"
            >
              Production AI and automation, for businesses that can&rsquo;t
              afford it to break.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
              className="mt-7 max-w-[52ch] text-[17px] leading-relaxed text-charcoal-soft"
            >
              I design and ship AI agents, automations, and full-stack
              software for operating companies — insurance, healthcare,
              e-commerce, and marketplaces. Fixed scope, direct access, and
              work that&rsquo;s still running months after launch.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex h-[52px] items-center rounded-full bg-charcoal px-8 text-[15px] font-medium text-paper transition-colors hover:bg-pine"
              >
                Book a call
              </Link>
              <Link
                href="/projects"
                className="inline-flex h-[52px] items-center rounded-full border border-paper-hairline-strong px-8 text-[15px] font-medium text-charcoal transition-colors hover:border-pine hover:text-pine"
              >
                See the work
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            className="flex flex-col justify-center gap-7 border-t border-paper-hairline-strong pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-[2.1rem] font-medium leading-none tracking-tight text-charcoal">
                  {s.value}
                </p>
                <p className="mt-2 text-[13.5px] leading-snug text-charcoal-faint">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— services ————————————————————— */

export function HomeServices() {
  return (
    <section className="relative border-t border-paper-hairline-strong bg-paper py-20 sm:py-28">
      <div className={WRAP}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-[clamp(1.7rem,3.2vw,2.5rem)] font-medium tracking-tight text-charcoal">
            What I take on
          </h2>
          <Link
            href="/services"
            className="text-[14px] font-medium text-pine hover:opacity-80"
          >
            Full scope and pricing
          </Link>
        </div>

        <div className="mt-10 divide-y divide-paper-hairline border-y border-paper-hairline-strong">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href="/services"
              className="group grid grid-cols-1 gap-3 py-7 sm:grid-cols-[1.4fr_1.6fr_auto] sm:items-center sm:gap-8"
            >
              <div>
                <p className="font-display text-[19px] font-medium text-charcoal group-hover:text-pine">
                  {s.name}
                </p>
                <p className="mt-1 text-[14px] text-charcoal-soft">{s.tagline}</p>
              </div>
              <p className="text-[13.5px] leading-relaxed text-charcoal-faint sm:max-w-[42ch]">
                {s.description}
              </p>
              <div className="flex items-baseline gap-2 text-[14px] text-charcoal-soft sm:justify-self-end">
                <span className="font-medium text-charcoal">{s.startingAt}</span>
                <span className="text-charcoal-faint">· {s.timeline}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— case studies ————————————————————— */

export function HomeCaseStudies() {
  const featured = CASE_STUDIES.slice(0, 4);
  return (
    <section className="relative border-t border-paper-hairline-strong bg-paper-sunk py-20 sm:py-28">
      <div className={WRAP}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-[clamp(1.7rem,3.2vw,2.5rem)] font-medium tracking-tight text-charcoal">
            Recent work
          </h2>
          <Link
            href="/projects"
            className="text-[14px] font-medium text-pine hover:opacity-80"
          >
            All projects
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[2px] bg-paper-hairline-strong sm:grid-cols-2">
          {featured.map((c) => (
            <div key={c.index} className="bg-paper-raised p-7">
              <p className="text-[12.5px] font-medium uppercase tracking-wide text-charcoal-faint">
                {c.category}
              </p>
              <p className="mt-2 font-display text-[21px] font-medium text-charcoal">
                {c.name}
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-charcoal-soft">
                {c.description}
              </p>
              <p className="mt-4 text-[14px] text-pine">
                <span className="font-semibold">{c.metric}</span> {c.metricLabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— process ————————————————————— */

export function HomeProcess() {
  return (
    <section className="relative border-t border-paper-hairline-strong bg-paper py-20 sm:py-28">
      <div className={WRAP}>
        <h2 className="font-display text-[clamp(1.7rem,3.2vw,2.5rem)] font-medium tracking-tight text-charcoal">
          How an engagement runs
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <div key={p.step}>
              <p className="font-display text-[14px] text-charcoal-faint">{p.step}</p>
              <p className="mt-3 text-[16.5px] font-medium text-charcoal">{p.title}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-charcoal-soft">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— press ————————————————————— */

export function HomePress() {
  if (PRESS.length === 0) return null;
  return (
    <section className="relative border-t border-paper-hairline-strong bg-paper-sunk py-14">
      <div className={WRAP}>
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-16">
          {PRESS.map((p) => (
            <a
              key={p.outlet}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-medium text-charcoal-faint transition-colors hover:text-charcoal"
            >
              {p.outlet}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— final CTA ————————————————————— */

export function HomeFinalCTA() {
  return (
    <section className="relative border-t border-paper-hairline-strong bg-charcoal py-24 sm:py-32">
      <div className={WRAP}>
        <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display max-w-[20ch] text-[clamp(1.9rem,3.8vw,3rem)] font-medium leading-[1.1] tracking-tight text-paper">
            Have something that needs to be built properly?
          </h2>
          <Link
            href="/contact"
            className="inline-flex h-[54px] shrink-0 items-center rounded-full bg-paper px-8 text-[15px] font-medium text-charcoal transition-colors hover:bg-pine hover:text-paper"
          >
            Book a call
          </Link>
        </div>
      </div>
    </section>
  );
}
