"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import ServiceIcon from "@/components/ServiceIcon";
import { SERVICES, SERVICE_CATEGORIES } from "@/lib/services";
import { BOOKING_URL, BUDGETS, TIMELINES } from "@/lib/site";

const STEPS = ["What you need", "Budget & timing", "About you", "Book a call"];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[14px] font-medium transition-colors ${
        active
          ? "border-bold-signal bg-bold-signal text-bold-ink"
          : "border-bold-line-strong text-bold-ink-dim hover:border-bold-ink-dim hover:text-bold-ink"
      }`}
    >
      {children}
    </button>
  );
}

const INPUT =
  "w-full rounded-xl border border-bold-line-strong bg-bold-bg px-4 py-3.5 text-[15px] text-bold-ink placeholder:text-bold-ink-dim/70 outline-none transition-colors focus:border-bold-signal-soft";

export default function BriefForm({ initialService }: { initialService?: string }) {
  const [step, setStep] = useState(0);
  const [services, setServices] = useState<string[]>(
    initialService && SERVICES.some((s) => s.slug === initialService) ? [initialService] : []
  );
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    country: "",
    details: "",
    website_url: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");

  const toggle = (slug: string) =>
    setServices((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]));

  const canNext =
    step === 0 ? services.length > 0 : step === 1 ? !!budget && !!timeline : true;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, services, budget, timeline }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.message || "Something went wrong.");
      setStatus("idle");
      setStep(3);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="rounded-3xl border border-bold-line-strong bg-bold-bg-raised p-6 sm:p-10">
      {/* progress */}
      <ol className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {STEPS.map((label, i) => (
          <li key={label} className="flex items-center gap-2.5">
            <span
              className={`grid h-7 w-7 place-items-center rounded-full text-[12px] font-semibold transition-colors ${
                i < step
                  ? "bg-bold-signal text-bold-ink"
                  : i === step
                  ? "bg-bold-signal text-bold-ink"
                  : "border border-bold-line-strong text-bold-ink-dim"
              }`}
            >
              {i < step ? <Check size={14} strokeWidth={3} /> : i + 1}
            </span>
            <span className={`text-[13px] font-medium ${i === step ? "text-bold-ink" : "text-bold-ink-dim"}`}>
              {label}
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-10 min-h-[340px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {step === 0 && (
              <div>
                <h2 className="text-[22px] font-semibold text-bold-ink">What can I help you with?</h2>
                <p className="mt-1.5 text-[14px] text-bold-ink-dim">Pick everything that applies.</p>
                <div className="mt-8 space-y-7">
                  {SERVICE_CATEGORIES.map((cat) => (
                    <div key={cat.id}>
                      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-bold-ink-dim">
                        {cat.label}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {SERVICES.filter((s) => s.category === cat.id).map((s) => (
                          <Chip key={s.slug} active={services.includes(s.slug)} onClick={() => toggle(s.slug)}>
                            <ServiceIcon name={s.icon} size={16} />
                            {s.name}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 className="text-[22px] font-semibold text-bold-ink">Budget and timing</h2>
                <p className="mt-1.5 text-[14px] text-bold-ink-dim">
                  A rough range is fine. It helps me suggest the right scope.
                </p>
                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.24em] text-bold-ink-dim">
                  Budget (USD)
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {BUDGETS.map((b) => (
                    <Chip key={b} active={budget === b} onClick={() => setBudget(b)}>
                      {b}
                    </Chip>
                  ))}
                </div>
                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.24em] text-bold-ink-dim">
                  When do you want to start?
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {TIMELINES.map((t) => (
                    <Chip key={t} active={timeline === t} onClick={() => setTimeline(t)}>
                      {t}
                    </Chip>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <form id="brief" onSubmit={submit}>
                <h2 className="text-[22px] font-semibold text-bold-ink">Tell me about you and the project</h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <input className={INPUT} placeholder="Your name *" required value={form.name} onChange={set("name")} autoComplete="name" />
                  <input className={INPUT} type="email" placeholder="Work email *" required value={form.email} onChange={set("email")} autoComplete="email" />
                  <input className={INPUT} placeholder="Company" value={form.company} onChange={set("company")} autoComplete="organization" />
                  <input className={INPUT} placeholder="Website" value={form.website} onChange={set("website")} autoComplete="url" />
                  <input className={`${INPUT} sm:col-span-2`} placeholder="Country" value={form.country} onChange={set("country")} autoComplete="country-name" />
                  <textarea
                    className={`${INPUT} min-h-[150px] resize-y sm:col-span-2`}
                    placeholder="What are you building, what's the problem, and what does success look like? *"
                    required
                    minLength={20}
                    value={form.details}
                    onChange={set("details")}
                  />
                  {/* honeypot */}
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden
                    value={form.website_url}
                    onChange={set("website_url")}
                  />
                </div>
                {status === "error" && <p className="mt-4 text-[14px] text-bold-signal-soft">{error}</p>}
              </form>
            )}

            {step === 3 && (
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-bold-signal text-bold-ink">
                    <Check size={20} strokeWidth={3} />
                  </span>
                  <h2 className="text-[22px] font-semibold text-bold-ink">Brief received. Thank you, {form.name.split(" ")[0]}.</h2>
                </div>
                {BOOKING_URL ? (
                  <>
                    <p className="mt-4 text-[15px] text-bold-ink-dim">
                      Last step: pick a time for a free 30-minute call. I&rsquo;ll have read your brief before we talk.
                    </p>
                    <div className="mt-6 overflow-hidden rounded-2xl border border-bold-line-strong bg-white">
                      <iframe
                        src={`${BOOKING_URL}${BOOKING_URL.includes("?") ? "&" : "?"}name=${encodeURIComponent(form.name)}&email=${encodeURIComponent(form.email)}`}
                        title="Book a call"
                        className="h-[680px] w-full"
                      />
                    </div>
                  </>
                ) : (
                  <p className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-bold-ink-dim">
                    I read every brief myself and reply within one business day with next steps and times
                    for a free 30-minute call. Check your inbox (and spam folder) for a reply from me.
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {step < 3 && (
        <div className="mt-8 flex items-center justify-between border-t border-bold-line pt-6">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className={`text-[14px] font-semibold text-bold-ink-dim transition-colors hover:text-bold-ink ${
              step === 0 ? "invisible" : ""
            }`}
          >
            ← Back
          </button>
          {step < 2 ? (
            <button
              type="button"
              disabled={!canNext}
              onClick={() => setStep((s) => s + 1)}
              className="inline-flex h-[52px] items-center rounded-full bg-bold-signal px-8 text-[15px] font-semibold text-bold-ink transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue →
            </button>
          ) : (
            <button
              type="submit"
              form="brief"
              disabled={status === "sending"}
              className="inline-flex h-[52px] items-center rounded-full bg-bold-signal px-8 text-[15px] font-semibold text-bold-ink transition-opacity disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : BOOKING_URL ? "Send & pick a time →" : "Send brief →"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
