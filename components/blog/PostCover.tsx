/**
 * Generated cover art for posts that have no image: a deterministic
 * navy/gold composition seeded from the slug, so every post gets its own
 * look without any assets.
 */
function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export default function PostCover({
  slug,
  label,
  className = "",
  large = false,
}: {
  slug: string;
  label?: string;
  className?: string;
  large?: boolean;
}) {
  const h = hash(slug);
  const x = 15 + (h % 70);
  const y = 10 + ((h >> 3) % 60);
  const x2 = 20 + ((h >> 6) % 65);
  const y2 = 30 + ((h >> 9) % 60);
  const angle = (h >> 4) % 360;

  return (
    <div
      aria-hidden
      className={`relative isolate overflow-hidden bg-navy ${className}`}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(60% 70% at ${x}% ${y}%, rgba(240,106,140,0.28), transparent 70%), radial-gradient(70% 80% at ${x2}% ${y2}%, rgba(163,32,63,0.75), transparent 72%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: large ? "56px 56px" : "36px 36px",
          transform: `rotate(${angle % 12}deg) scale(1.3)`,
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, #000, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, #000, transparent 80%)",
        }}
      />
      <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
      {label && (
        <span
          className={`absolute bottom-4 left-5 font-mono uppercase tracking-[0.24em] text-gold ${
            large ? "text-[11px]" : "text-[9.5px]"
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
}
