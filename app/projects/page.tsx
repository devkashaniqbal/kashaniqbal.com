import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import PageHeader from "@/components/PageHeader";
import { BookCTA } from "@/components/sections/HomeSections";
import { CASE_STUDIES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies from AI platforms, marketplaces, and automation systems Kashan Iqbal has shipped to production.",
  alternates: { canonical: "/projects" },
};

const WRAP = "mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16";

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="relative bg-bg">
        <PageHeader eyebrow="Work" title="Things I&rsquo;ve" accent="shipped.">
          <p>
            AI platforms, marketplaces and automation systems — built,
            launched and run in production.
          </p>
        </PageHeader>

        <section className="py-20 sm:py-24">
          <div className={`${WRAP} space-y-8`}>
            {CASE_STUDIES.map((c) => (
              <article
                key={c.name}
                className="glass-panel group grid overflow-hidden lg:grid-cols-[0.8fr_1.2fr]"
              >
                {/* metric */}
                <div className="relative isolate flex flex-col justify-between overflow-hidden border-b border-hairline p-8 sm:p-10 lg:border-b-0 lg:border-r">
                  <div
                    aria-hidden
                    className="gold-glow pointer-events-none absolute inset-0 -z-10 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-soft">
                    {c.index} · {c.category}
                  </p>
                  <div className="mt-16 lg:mt-24">
                    <p className="gold-text font-display text-[clamp(3.2rem,6vw,5rem)] font-extrabold leading-none tracking-tight">
                      {c.metric}
                    </p>
                    <p className="mt-3 max-w-[24ch] text-[14px] leading-snug text-ink-soft">
                      {c.metricLabel}
                    </p>
                  </div>
                </div>

                {/* detail */}
                <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">
                  <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold tracking-tight text-ink">
                    {c.name}
                  </h2>
                  <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-ink-soft">
                    {c.description}
                  </p>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {c.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-hairline-strong px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-soft"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <BookCTA />
      </main>
      <Footer />
    </>
  );
}
