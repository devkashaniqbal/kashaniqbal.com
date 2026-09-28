"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PRESS } from "@/lib/content";
import Icon from "@/components/Icon";
import { CONTAINER, EASE, Reveal } from "./shared";

export default function Press() {
  return (
    <section className="py-10 lg:py-16">
      <div className={CONTAINER}>
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#9a9da6]">
            As featured in
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PRESS.map((p, i) => (
            <motion.a
              key={p.outlet}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col overflow-hidden rounded-[24px] border border-hairline bg-white"
              style={{
                boxShadow:
                  "0 1px 2px rgba(20,30,40,0.03), 0 20px 50px -30px rgba(30,50,65,0.18)",
              }}
            >
              <div
                className="relative w-full overflow-hidden bg-[#0a0a0c]"
                style={{ aspectRatio: `${p.width} / ${p.height}` }}
              >
                <Image
                  src={p.image}
                  alt={`${p.outlet} — feature on Kashan Iqbal`}
                  fill
                  sizes="(max-width: 1024px) 90vw, 44vw"
                  className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-6 py-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9a9da6]">
                    As featured in
                  </p>
                  <p className="mt-1 text-[16px] font-semibold tracking-tight text-ink">
                    {p.outlet}
                  </p>
                </div>
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-400 group-hover:border-[#C9BFF8]"
                  style={{
                    background: "#F1EEFE",
                    borderColor: "#E2DDFB",
                    color: "#6D5BE8",
                  }}
                >
                  <Icon name="arrow-up-right" size={15} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
