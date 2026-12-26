import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import Icon from "@/components/Icon";
import { NewsletterCard } from "@/components/Newsletter";
import { PLATFORMS } from "@/lib/feed";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Kashan Iqbal — freelance and consulting engagements, collaborations, or just to say hello.",
  alternates: { canonical: "/contact" },
};

const EMAIL = "hello@kashaniqbal.com";
const WRAP = "mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16";

const BRIEF = [
  "What you want built (or fixed) — and why now",
  "Rough timeline and budget range",
  "Links: your site, product, or anything I should see first",
];

const REASONS = [
  { title: "Project", body: "AI product, automation or full-stack build for your business." },
  { title: "Collaboration", body: "Sponsorships, guest appearances, co-created content." },
  { title: "Just hello", body: "Feedback on a video or post — I read everything myself." },
];

export default function ContactPage() {
  return (
    <>
      <Navbar theme="bold" />
      <main className="relative bg-bold-bg pb-24">
        <section className="relative border-b border-bold-line pb-16 pt-40 sm:pb-20 sm:pt-48">
          <div className={WRAP}>
            <h1 className="font-sans text-[clamp(2.4rem,5.5vw,4.4rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
              Let&rsquo;s build <span className="text-bold-signal">something.</span>
            </h1>
            <p className="mt-6 max-w-[58ch] text-[16.5px] leading-relaxed text-bold-ink-dim">
              The fastest way to reach me is email. Tell me what you&rsquo;re
              working on and I&rsquo;ll reply personally.
            </p>
          </div>
        </section>

        <section className="pt-16">
          <div className={`${WRAP} grid gap-6 lg:grid-cols-[1.2fr_1fr]`}>
            {/* primary */}
            <div className="relative overflow-hidden rounded-sm border border-bold-line-strong bg-bold-bg-raised p-8 sm:p-12">
              <span className="flex h-12 w-12 items-center justify-center rounded-[14px] border border-bold-line-strong bg-bold-signal/10 text-bold-signal">
                <Icon name="mail" size={22} />
              </span>
              <p className="mt-8 text-[13px] font-semibold uppercase tracking-wide text-bold-lime">
                Email
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-3 block break-all font-sans text-[clamp(1.4rem,3.2vw,2.2rem)] font-[800] leading-tight tracking-tight text-bold-ink transition-colors hover:text-bold-lime"
              >
                {EMAIL}
              </a>

              <a
                href={`mailto:${EMAIL}?subject=Project%20inquiry`}
                className="mt-8 inline-flex h-[52px] items-center rounded-full bg-bold-signal px-8 text-[15px] font-semibold text-bold-ink transition-colors hover:bg-bold-signal-soft"
              >
                Book a Call
              </a>

              <div className="mt-10 border-t border-bold-line-strong pt-8">
                <p className="text-[12px] font-semibold uppercase tracking-wide text-bold-ink-dim">
                  Helpful to include
                </p>
                <ul className="mt-4 space-y-3">
                  {BRIEF.map((b) => (
                    <li key={b} className="flex gap-3 text-[14.5px] text-bold-ink-dim">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bold-lime" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* reasons */}
            <div className="grid gap-6">
              {REASONS.map((r) => (
                <div key={r.title} className="rounded-sm border border-bold-line-strong bg-bold-bg-raised p-7">
                  <h2 className="font-sans text-[18px] font-[800] uppercase tracking-tight text-bold-ink">
                    {r.title}
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-bold-ink-dim">{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* socials */}
        <section className="pt-24">
          <div className={WRAP}>
            <p className="text-[13px] font-semibold uppercase tracking-wide text-bold-lime">
              Elsewhere
            </p>
            <h2 className="mt-3 font-sans text-[clamp(1.8rem,3.6vw,2.6rem)] font-[900] uppercase leading-[1.02] tracking-tight text-bold-ink">
              Find me on
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {PLATFORMS.map((p) => (
                <li key={p.key}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col items-center justify-center gap-3 rounded-sm border border-bold-line-strong bg-bold-bg-raised px-4 py-8 text-center transition-transform duration-300 hover:-translate-y-1"
                  >
                    <span className="h-2 w-2 rounded-full bg-bold-lime" />
                    <span className="font-sans text-[14px] font-[800] uppercase tracking-tight text-bold-ink transition-colors group-hover:text-bold-lime">
                      {p.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pt-24">
          <div className={WRAP}>
            <NewsletterCard source="contact" />
          </div>
        </section>
      </main>
      <Footer theme="bold" />
    </>
  );
}
