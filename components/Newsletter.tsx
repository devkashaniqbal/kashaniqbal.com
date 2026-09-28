"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

const PERKS = [
  "One email a week — what I built, broke and learned",
  "New videos and posts before they go public",
  "Real numbers and playbooks, no fluff",
];

function Form({ source }: { source: string }) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, website }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
      };
      if (res.ok && data.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.message ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <div className="w-full">
      {status === "success" ? (
          <div
            className="animate-in fade-in slide-in-from-bottom-2 flex items-center gap-3 rounded-2xl border border-gold-dim bg-gold-dim/30 px-5 py-4 duration-500"
            role="status"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-navy-deep">
              ✓
            </span>
            <p className="text-[14.5px] text-ink">
              You&rsquo;re in. Watch your inbox for the next issue.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="w-full">
            <div
              className="flex w-full flex-col gap-2 rounded-[28px] border border-hairline-strong bg-white/[0.04] p-1.5 transition-colors focus-within:border-gold-soft sm:flex-row sm:rounded-full"
            >
              <label htmlFor={`nl-${source}`} className="sr-only">
                Email address
              </label>
              <input
                id={`nl-${source}`}
                type="email"
                name="email"
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-invalid={status === "error"}
                aria-describedby={`nl-msg-${source}`}
                className="min-w-0 flex-1 bg-transparent px-5 py-3 text-[15px] text-ink outline-none placeholder:text-ink-faint"
              />
              {/* honeypot — hidden from people and assistive tech */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex h-12 shrink-0 items-center justify-center rounded-full px-7 text-[14.5px] font-semibold text-navy-deep transition-opacity disabled:opacity-60"
                style={{
                  background:
                    "linear-gradient(135deg, #e8c98a 0%, #d4af6a 60%, #a3854f 100%)",
                }}
              >
                {status === "loading" ? "Subscribing…" : "Subscribe"}
              </button>
            </div>
            <p
              id={`nl-msg-${source}`}
              role="status"
              aria-live="polite"
              className={`mt-3 min-h-[1.25rem] pl-2 text-[12.5px] ${
                status === "error" ? "text-[#f0a3a3]" : "text-ink-faint"
              }`}
            >
              {status === "error"
                ? message
                : "No spam. Unsubscribe anytime."}
            </p>
          </form>
        )}
    </div>
  );
}

/** Full card — for the homepage and blog index. */
export function NewsletterCard({ source = "site" }: { source?: string }) {
  return (
    <section className="relative isolate overflow-hidden rounded-[28px] border border-hairline bg-surface p-8 sm:p-12 lg:p-14">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[420px] w-[420px] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(212,175,106,0.20), transparent 70%)",
        }}
      />
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
            Newsletter
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,3.6vw,2.7rem)] font-extrabold leading-[1.05] tracking-tight text-ink">
            Build in public,{" "}
            <span className="gold-text">straight to your inbox.</span>
          </h2>
          <ul className="mt-6 space-y-3">
            {PERKS.map((p) => (
              <li key={p} className="flex gap-3 text-[14.5px] text-ink-soft">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <Form source={source} />
      </div>
    </section>
  );
}

/** Compact inline version — for the end of a blog post. */
export function NewsletterInline({ source = "post" }: { source?: string }) {
  return (
    <aside className="rounded-3xl border border-hairline bg-surface p-7 sm:p-9">
      <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
        Enjoyed this?
      </p>
      <h3 className="mt-2 font-display text-[22px] font-bold leading-snug tracking-tight text-ink">
        Get the next one in your inbox.
      </h3>
      <p className="mt-2 mb-6 max-w-[48ch] text-[14.5px] text-ink-soft">
        One email a week on building AI products — what worked, what broke.
      </p>
      <Form source={source} />
    </aside>
  );
}
