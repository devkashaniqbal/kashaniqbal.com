"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ABOUT } from "@/lib/content";
import { CONTAINER, EASE, Reveal, SectionIntro } from "./shared";

export default function AboutPreview() {
  return (
    <section id="about" className="scroll-mt-28 py-28 lg:py-40">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
          <Reveal>
            <div
              className="relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-[28px] border border-hairline lg:mx-0"
              style={{
                background:
                  "linear-gradient(165deg, #f7f8fa 0%, #eef0f4 55%, #f4f2ee 100%)",
                boxShadow:
                  "0 1px 2px rgba(20,20,30,0.04), 0 24px 60px -28px rgba(20,20,30,0.14)",
              }}
            >
              {ABOUT.portrait && (
                <Image
                  src="/gallery/kashan-iqbal-editorial-portrait.jpg"
                  alt={`Portrait of ${ABOUT.name}`}
                  fill
                  sizes="(max-width: 1024px) 80vw, 360px"
                  className="object-cover"
                />
              )}
            </div>
          </Reveal>

          <div>
            <SectionIntro
              number="01"
              eyebrow="About"
              title={
                <>
                  I build things,
                  <br />
                  <span className="text-[#9a9da6]">then write about it.</span>
                </>
              }
            />

            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[46ch] text-[16.5px] leading-[1.75] text-ink-soft">
                {ABOUT.line}
              </p>
            </Reveal>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
              className="mt-9"
            >
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[14.5px] font-medium text-ink-soft transition-colors hover:text-ink"
              >
                Read the full story
                <span className="transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
