import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import PageHeader from "@/components/PageHeader";
import { BookCTA } from "@/components/sections/HomeSections";
import VoiceAgentDemo from "@/components/VoiceAgentDemo";
import { SERVICES, PROCESS, SERVICE_FAQS } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI automation, AI products, and full-stack MVPs — built and shipped for businesses worldwide. Fixed scope, clear pricing, no agency overhead.",
  alternates: { canonical: "/services" },
};

const WRAP = "mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16";

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    provider: {
      "@type": "Person",
      name: "Kashan Iqbal",
      url: "https://kashaniqbal.com",
    },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.tagline },
        priceSpecification: {
          "@type": "PriceSpecification",
          price: s.startingAt.replace(/[^0-9.]/g, ""),
          priceCurrency: "USD",
        },
      })),
    },
  };

  return (
    <>
      <Navbar />
      <main className="relative bg-bg">
        <PageHeader eyebrow="Services" title="Built to ship," accent="not to demo.">
          <p>
            I take on a small number of AI and full-stack engagements at a
            time — for founders and teams anywhere in the world. Fixed scope,
            clear pricing, one person accountable end to end.
          </p>
        </PageHeader>

        {/* packages */}
        <section className="pt-16 pb-20 sm:pb-28">
          <div className={`${WRAP} grid gap-6 lg:grid-cols-2`}>
            {SERVICES.map((s) => (
              <article
                key={s.slug}
                className="glass-panel group flex flex-col p-8 transition-transform duration-500 hover:-translate-y-1 sm:p-9"
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-display text-[22px] font-bold tracking-tight text-ink">
                    {s.name}
                  </h2>
                  <span
                    className="shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold text-navy-deep"
                    style={{
                      background:
                        "linear-gradient(135deg, #e8c98a 0%, #d4af6a 60%, #a3854f 100%)",
                    }}
                  >
                    {s.startingAt}
                  </span>
                </div>
                <p className="mt-2 text-[14.5px] text-ink-soft">{s.tagline}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                  {s.timeline}
                </p>

                <p className="mt-5 text-[14.5px] leading-relaxed text-ink-soft">
                  {s.description}
                </p>

                <div className="mt-6 border-t border-hairline pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    You get
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex gap-3 text-[14px] text-ink-soft">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-hairline pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    Good fit if
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {s.goodFit.map((g) => (
                      <li key={g} className="flex gap-3 text-[14px] text-ink-soft">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full border border-gold" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {s.stack.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-hairline-strong px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex h-[46px] w-fit items-center rounded-full border border-hairline-strong px-6 text-[14px] font-medium text-ink transition-colors group-hover:border-gold-soft group-hover:text-gold"
                >
                  Discuss this →
                </Link>
              </article>
            ))}
          </div>

          <p className={`${WRAP} mt-8 text-[13.5px] text-ink-faint`}>
            Prices are starting points, not quotes — every project gets a
            fixed scope after a discovery call. Doesn&rsquo;t fit neatly into
            one package?{" "}
            <Link href="/contact" className="text-gold hover:opacity-80">
              Tell me what you need
            </Link>
            .
          </p>
        </section>

        {/* live demo */}
        <section className="border-t border-hairline pb-20 pt-20 sm:pb-28 sm:pt-28">
          <div className={`${WRAP} max-w-[900px]`}>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
              Try it live
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight tracking-tight text-ink">
              This is what an AI Automation Build sounds like.
            </h2>
            <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-ink-soft">
              Hold the button and talk — this agent is live, not a script.
              Pick a persona and see how it handles a real conversation.
            </p>
            <div className="mt-8">
              <VoiceAgentDemo compact />
            </div>
            <p className="mt-5 text-[13.5px] text-ink-soft">
              <Link href="/demo" className="text-gold hover:opacity-80">
                Open the full demo →
              </Link>
            </p>
          </div>
        </section>

        {/* process */}
        <section className="border-t border-hairline pb-20 pt-20 sm:pb-28 sm:pt-28">
          <div className={WRAP}>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
              How it works
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight tracking-tight text-ink">
              Four steps, no surprises.
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((p) => (
                <div key={p.step} className="glass-panel p-7">
                  <p className="gold-text font-display text-[32px] font-extrabold leading-none">
                    {p.step}
                  </p>
                  <h3 className="mt-5 font-display text-[16.5px] font-bold text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* faqs */}
        <section className="pb-24 sm:pb-32">
          <div className={`${WRAP} max-w-[820px]`}>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
              Working together
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight tracking-tight text-ink">
              Before you book a call
            </h2>
            <div className="mt-10 divide-y divide-hairline border-y border-hairline">
              {SERVICE_FAQS.map((f) => (
                <div key={f.question} className="py-6">
                  <h3 className="font-display text-[16.5px] font-bold text-ink">
                    {f.question}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-soft">
                    {f.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <BookCTA />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
