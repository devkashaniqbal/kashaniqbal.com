import Link from "next/link";
import { PLATFORMS } from "@/lib/feed";

const LINKS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/projects" },
  { label: "Watch", href: "/watch" },
  { label: "Read", href: "/writing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-hairline bg-navy-deep">
      <div className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 py-16 sm:px-10 md:grid-cols-[1.4fr_1fr_1fr] lg:px-16">
        <div>
          <p className="font-display text-[20px] font-bold tracking-tight text-ink">
            Kashan Iqbal
          </p>
          <p className="mt-3 max-w-[36ch] text-[14px] leading-relaxed text-ink-soft">
            AI engineer and full-stack developer. I build in public — videos,
            posts and the occasional postmortem.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex h-11 items-center rounded-full border border-hairline-strong px-6 text-[14px] font-medium text-ink transition-colors hover:border-gold-soft hover:text-gold"
          >
            Book a Call
          </Link>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink-faint">
            Explore
          </p>
          <ul className="mt-4 space-y-3">
            {LINKS.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="text-[14px] text-ink-soft transition-colors hover:text-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink-faint">
            Follow
          </p>
          <ul className="mt-4 space-y-3">
            {PLATFORMS.map((p) => (
              <li key={p.key}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] text-ink-soft transition-colors hover:text-gold"
                >
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-hairline px-6 py-6 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint">
        © {new Date().getFullYear()} Kashan Iqbal
      </div>
    </footer>
  );
}
