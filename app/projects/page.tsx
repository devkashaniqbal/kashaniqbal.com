import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { AgencyFinalCTA } from "@/components/sections/Agency";
import { CASE_STUDIES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies from AI platforms, marketplaces, and automation systems Kashan Iqbal has shipped to production.",
  alternates: { canonical: "/projects" },
};

const WRAP = "mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16";

const TILE_BG = [
  "bg-bold-signal text-bold-ink",
  "bg-bold-bg-raised text-bold-ink",
  "bg-bold-plum text-bold-ink",
  "bg-bold-bg-raised text-bold-ink",
  "bg-bold-signal text-bold-ink",
  "bg-bold-bg-raised text-bold-ink",
];

export default function ProjectsPage() {
  return (
    <>
      <Navbar theme="bold" />
      <main className="relative bg-bold-bg">
        <section className="relative border-b border-bold-line pb-16 pt-40 sm:pb-20 sm:pt-48">
          <div className={WRAP}>
            <h1 className="font-sans text-[clamp(2.4rem,5.5vw,4.4rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
              Things I&rsquo;ve <span className="text-bold-signal">shipped.</span>
            </h1>
            <p className="mt-6 max-w-[58ch] text-[16.5px] leading-relaxed text-bold-ink-dim">
              AI platforms, marketplaces, and automation systems — built,
              launched, and run in production.
            </p>
          </div>
        </section>

        <section className="py-20 sm:py-28">
          <div className={`${WRAP} grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3`}>
            {CASE_STUDIES.map((c, i) => (
              <Link
                key={c.slug}
                href={`/work/${c.slug}`}
                className={`group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-sm border border-bold-line p-7 transition-transform duration-300 hover:-translate-y-1 ${
                  c.image ? "text-bold-ink" : TILE_BG[i % TILE_BG.length]
                }`}
              >
                {c.image && (
                  <>
                    <Image
                      src={c.image}
                      alt={c.name}
                      fill
                      className="object-cover object-top opacity-80 transition-opacity duration-300 group-hover:opacity-55"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bold-bg via-bold-bg/55 to-bold-bg/10" />
                  </>
                )}

                <div className="relative flex items-start justify-between">
                  <span className="text-[12.5px] font-semibold uppercase tracking-wide opacity-70">
                    {c.category}
                  </span>
                  <span className="text-[12.5px] font-semibold opacity-50">{c.index}</span>
                </div>

                <div className="relative">
                  <p className="font-sans text-[24px] font-[800] uppercase leading-[1.02] tracking-tight">
                    {c.name}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed opacity-80">{c.description}</p>
                  <p className="mt-4 text-[14px] font-semibold">
                    {c.metric} <span className="font-normal opacity-70">{c.metricLabel}</span>
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {c.stack.slice(0, 3).map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-current/30 px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-wide opacity-70"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <AgencyFinalCTA />
      </main>
      <Footer theme="bold" />
    </>
  );
}
