import Image from "next/image";
import { TESTIMONIALS, type Testimonial } from "@/lib/testimonials";

const WRAP = "mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-16";

/**
 * Renders nothing until lib/testimonials.ts has real entries.
 * Filter by service or case study to show only relevant quotes.
 */
export default function Testimonials({
  service,
  caseStudy,
  title = "What clients say",
}: {
  service?: string;
  caseStudy?: string;
  title?: string;
}) {
  let items: Testimonial[] = TESTIMONIALS;
  if (caseStudy) items = items.filter((t) => t.caseStudy === caseStudy);
  else if (service) items = items.filter((t) => t.services?.includes(service));
  if (items.length === 0) return null;

  return (
    <section className="border-t border-bold-line py-20 sm:py-28">
      <div className={WRAP}>
        <p className="font-mono text-[11.5px] uppercase tracking-[0.28em] text-bold-lime">Testimonials</p>
        <h2 className="mt-3 font-sans text-[clamp(1.8rem,3.6vw,2.8rem)] font-[800] leading-[1.02] tracking-[-0.03em] text-bold-ink">
          {title}
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <figure
              key={t.name + t.company}
              className="flex flex-col rounded-2xl border border-bold-line-strong bg-bold-bg-raised p-7"
            >
              <span className="font-display text-[56px] leading-[0.6] text-bold-signal-soft">&ldquo;</span>
              <blockquote className="mt-3 flex-1 text-[15.5px] leading-relaxed text-bold-ink">{t.quote}</blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-bold-line pt-5">
                {t.avatar ? (
                  <span className="relative h-11 w-11 overflow-hidden rounded-full">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                  </span>
                ) : (
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-bold-signal text-[15px] font-semibold text-bold-ink">
                    {t.name.charAt(0)}
                  </span>
                )}
                <span>
                  <span className="block text-[14px] font-semibold text-bold-ink">{t.name}</span>
                  <span className="block text-[12.5px] text-bold-ink-dim">
                    {t.role}, {t.company}
                    {t.country ? ` · ${t.country}` : ""}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
