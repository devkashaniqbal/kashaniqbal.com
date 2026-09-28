export default function PageHeader({
  eyebrow,
  title,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  /** Rendered in gold after the title. */
  accent?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden pt-36 sm:pt-44">
      <div
        aria-hidden
        className="gold-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 70% 80% at 30% 20%, #000, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 80% at 30% 20%, #000, transparent 75%)",
        }}
      />
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
          {eyebrow}
        </p>
        <h1
          className="mt-4 max-w-[20ch] font-display font-extrabold leading-[1.02] tracking-[-0.03em] text-ink"
          style={{ fontSize: "clamp(2.4rem, 5.6vw, 4.4rem)" }}
        >
          {title}
          {accent && (
            <>
              {" "}
              <span className="gold-text">{accent}</span>
            </>
          )}
        </h1>
        {children && (
          <div className="mt-6 max-w-[56ch] text-[16.5px] leading-relaxed text-ink-soft">
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
