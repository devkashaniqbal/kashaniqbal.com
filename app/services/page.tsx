import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { AgencyFinalCTA } from "@/components/sections/Agency";
import VoiceAgentDemo from "@/components/VoiceAgentDemo";
import { SERVICES, SERVICE_CATEGORIES, PROCESS, SERVICE_FAQS } from "@/lib/services";
import ServiceIcon from "@/components/ServiceIcon";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI agents, automation, voice AI, SaaS, mobile apps, Shopify and more — built and shipped for businesses worldwide. Fixed scope, clear starting prices.",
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
        itemOffered: { "@type": "Service", name: s.name, description: s.tagline, url: `https://kashaniqbal.com/services/${s.slug}` },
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
      <Navbar theme="bold" />
      <main className="relative bg-bold-bg">
        {/* header */}
        <section className="relative border-b border-bold-line pb-16 pt-40 sm:pb-20 sm:pt-48">
          <div className={WRAP}>
            <h1 className="font-sans text-[clamp(2.4rem,5.5vw,4.4rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
              Built to ship, <span className="text-bold-signal-soft">not to demo.</span>
            </h1>
            <p className="mt-6 max-w-[58ch] text-[16.5px] leading-relaxed text-bold-ink-dim">
              {SERVICES.length} services across AI, product builds and specialist
              engineering, for founders, businesses and agencies anywhere in
              the world. Fixed scope, clear starting prices, one person
              accountable end to end.
            </p>
          </div>
        </section>

        {/* catalog */}
        <section className="py-20 sm:py-28">
          <div className={WRAP}>
            {SERVICE_CATEGORIES.map((cat) => (
              <div key={cat.id} className="mb-20 last:mb-0">
                <div className="flex flex-col gap-2 border-b border-bold-line-strong pb-6 sm:flex-row sm:items-end sm:justify-between">
                  <h2 className="font-sans text-[clamp(1.6rem,3vw,2.3rem)] font-[800] tracking-[-0.03em] text-bold-ink">
                    {cat.label}
                  </h2>
                  <p className="text-[14px] text-bold-ink-dim">{cat.blurb}</p>
                </div>
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {SERVICES.filter((s) => s.category === cat.id).map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="group relative flex flex-col overflow-hidden rounded-2xl border border-bold-line-strong bg-bold-bg-raised p-7 transition-all duration-300 hover:-translate-y-1 hover:border-bold-signal-soft"
                    >
                      <span
                        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-bold-signal opacity-0 blur-[60px] transition-opacity duration-500 group-hover:opacity-40"
                        aria-hidden
                      />
                      <div className="relative flex items-start justify-between">
                        <span className="grid h-12 w-12 place-items-center rounded-xl border border-bold-line-strong text-bold-signal-soft">
                          <ServiceIcon name={s.icon} />
                        </span>
                        <span className="rounded-full border border-bold-line-strong px-3 py-1 text-[12px] font-semibold text-bold-ink">
                          from {s.startingAt}
                        </span>
                      </div>
                      <h3 className="relative mt-7 text-[19px] font-semibold text-bold-ink">{s.name}</h3>
                      <p className="relative mt-2 flex-1 text-[14px] leading-relaxed text-bold-ink-dim">{s.tagline}</p>
                      <div className="relative mt-7 flex items-center justify-between border-t border-bold-line pt-5 text-[13px]">
                        <span className="text-bold-ink-dim">{s.timeline}</span>
                        <span className="font-semibold text-bold-ink transition-colors group-hover:text-bold-lime">
                          View details →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className={`${WRAP} mt-12 text-[13.5px] text-bold-ink-dim`}>
            Prices are starting points, not quotes. Every project gets a fixed scope after a discovery call.
            Doesn&rsquo;t fit neatly into one service?{" "}
            <Link href="/start" className="text-bold-lime hover:opacity-80">
              Tell me what you need
            </Link>
            .
          </p>
        </section>

        {/* live demo */}
        <section className="border-t border-bold-line bg-bold-bg-raised py-20 sm:py-28">
          <div className={`${WRAP} max-w-[900px]`}>
            <p className="text-[13px] font-semibold uppercase tracking-wide text-bold-lime">
              Try it live
            </p>
            <h2 className="mt-3 font-sans text-[clamp(1.8rem,3.6vw,2.6rem)] font-[900] uppercase leading-[1.02] tracking-tight text-bold-ink">
              This is what an AI Voice Agent sounds like.
            </h2>
            <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-bold-ink-dim">
              Hold the button and talk — this agent is live, not a script.
              Pick a persona and see how it handles a real conversation.
            </p>
            <div className="mt-8">
              <VoiceAgentDemo compact />
            </div>
            <p className="mt-5 text-[13.5px] text-bold-ink-dim">
              <Link href="/demo" className="text-bold-lime hover:opacity-80">
                Open the full demo →
              </Link>
            </p>
          </div>
        </section>

        {/* process */}
        <section className="border-t border-bold-line py-20 sm:py-28">
          <div className={WRAP}>
            <p className="text-[13px] font-semibold uppercase tracking-wide text-bold-lime">
              How it works
            </p>
            <h2 className="mt-3 font-sans text-[clamp(1.8rem,3.6vw,2.6rem)] font-[900] uppercase leading-[1.02] tracking-tight text-bold-ink">
              Four steps, no surprises.
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((p) => (
                <div key={p.step} className="border-t-2 border-bold-signal pt-5">
                  <p className="font-sans text-[34px] font-[900] text-bold-ink-dim">{p.step}</p>
                  <h3 className="mt-3 text-[16.5px] font-semibold text-bold-ink">{p.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-bold-ink-dim">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* faqs */}
        <section className="border-t border-bold-line bg-bold-bg-raised py-20 sm:py-28">
          <div className={`${WRAP} max-w-[820px]`}>
            <p className="text-[13px] font-semibold uppercase tracking-wide text-bold-lime">
              Working together
            </p>
            <h2 className="mt-3 font-sans text-[clamp(1.8rem,3.6vw,2.6rem)] font-[900] uppercase leading-[1.02] tracking-tight text-bold-ink">
              Before you book a call
            </h2>
            <div className="mt-10 border-t border-bold-line-strong">
              {SERVICE_FAQS.map((f) => (
                <details key={f.question} className="group border-b border-bold-line-strong py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[16px] font-semibold text-bold-ink marker:content-none">
                    {f.question}
                    <span className="relative h-4 w-4 shrink-0">
                      <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-bold-ink-dim" />
                      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-bold-ink-dim transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[62ch] text-[14.5px] leading-relaxed text-bold-ink-dim">
                    {f.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <AgencyFinalCTA />
      </main>
      <Footer theme="bold" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
