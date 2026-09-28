import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import PageHeader from "@/components/PageHeader";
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
      <Navbar />
      <main className="relative bg-bg pb-24">
        <PageHeader eyebrow="Contact" title="Let&rsquo;s build" accent="something.">
          <p>
            The fastest way to reach me is email. Tell me what you&rsquo;re
            working on and I&rsquo;ll reply personally.
          </p>
        </PageHeader>

        <section className="pt-16">
          <div className={`${WRAP} grid gap-6 lg:grid-cols-[1.2fr_1fr]`}>
            {/* primary */}
            <div className="glass-panel relative isolate overflow-hidden p-8 sm:p-12">
              <div
                aria-hidden
                className="gold-glow pointer-events-none absolute inset-0 -z-10 opacity-70"
              />
              <span className="flex h-12 w-12 items-center justify-center rounded-[14px] border border-gold-dim bg-gold-dim/30 text-gold">
                <Icon name="mail" size={22} />
              </span>
              <p className="mt-8 font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
                Email
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-3 block break-all font-display text-[clamp(1.5rem,3.4vw,2.4rem)] font-extrabold leading-tight tracking-tight text-ink transition-colors hover:text-gold"
              >
                {EMAIL}
              </a>

              <a
                href={`mailto:${EMAIL}?subject=Project%20inquiry`}
                className="mt-8 inline-flex h-[52px] items-center rounded-full px-8 text-[15px] font-semibold text-navy-deep"
                style={{
                  background:
                    "linear-gradient(135deg, #e8c98a 0%, #d4af6a 60%, #a3854f 100%)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.4), 0 10px 30px -10px rgba(212,175,106,0.55)",
                }}
              >
                Book a Call
              </a>

              <div className="mt-10 border-t border-hairline pt-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink-faint">
                  Helpful to include
                </p>
                <ul className="mt-4 space-y-3">
                  {BRIEF.map((b) => (
                    <li key={b} className="flex gap-3 text-[14.5px] text-ink-soft">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* reasons */}
            <div className="grid gap-6">
              {REASONS.map((r) => (
                <div key={r.title} className="glass-panel p-7">
                  <h2 className="font-display text-[18px] font-bold text-ink">
                    {r.title}
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
                    {r.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* socials */}
        <section className="pt-24">
          <div className={WRAP}>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
              Elsewhere
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-extrabold leading-tight tracking-tight text-ink">
              Find me on
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {PLATFORMS.map((p) => (
                <li key={p.key}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel group flex h-full flex-col items-center justify-center gap-3 px-4 py-8 text-center transition-transform duration-500 hover:-translate-y-1"
                    style={{ borderRadius: 16 }}
                  >
                    <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_12px_var(--color-gold)]" />
                    <span className="font-display text-[15px] font-bold text-ink transition-colors group-hover:text-gold">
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
      <Footer />
    </>
  );
}
