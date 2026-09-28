"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CASE_STUDIES } from "@/lib/content";
import { CONTAINER, EASE, SectionIntro } from "./shared";

export default function ProjectsPreview() {
  const featured = CASE_STUDIES.slice(0, 2);

  return (
    <section
      id="projects"
      className="scroll-mt-28 bg-[#F1F2FE] py-28 lg:py-40"
    >
      <div className={CONTAINER}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionIntro
            number="02"
            eyebrow="Projects & case studies"
            title={
              <>
                Projects
                <br />
                <span className="text-[#9a9da6]">I&rsquo;ve shipped.</span>
              </>
            }
          />
          <Link
            href="/projects"
            className="group mb-2 inline-flex items-center gap-2 text-[14px] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            All projects
            <span className="transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-0.5">
              ↗
            </span>
          </Link>
        </div>

        <div className="mt-16 lg:mt-24">
          {featured.map((cs, i) => (
            <motion.div
              key={cs.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, ease: EASE, delay: i * 0.08 }}
              className="grid grid-cols-1 gap-6 border-t border-hairline py-10 last:border-b lg:grid-cols-[64px_1fr_minmax(200px,0.5fr)] lg:gap-10 lg:py-12"
            >
              <span className="font-mono text-[12px] text-[#b3b6be] lg:pt-1">
                {cs.index}
              </span>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3
                    className="font-semibold tracking-[-0.03em] text-ink"
                    style={{ fontSize: "clamp(1.4rem, 2.6vw, 1.9rem)" }}
                  >
                    {cs.name}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9da6]">
                    {cs.category}
                  </span>
                </div>
                <p className="mt-3 max-w-[52ch] text-[14.5px] leading-relaxed text-ink-soft">
                  {cs.description}
                </p>
              </div>
              <div className="lg:border-l lg:border-hairline lg:pl-10">
                <p
                  className="metal-text font-semibold tracking-[-0.03em]"
                  style={{ fontSize: "clamp(2rem, 3.4vw, 2.6rem)" }}
                >
                  {cs.metric}
                </p>
                <p className="mt-1.5 max-w-[22ch] text-[12.5px] leading-relaxed text-ink-soft">
                  {cs.metricLabel}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
