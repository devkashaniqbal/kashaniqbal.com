import Link from "next/link";

const WRAP = "mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-16";
const GITHUB_USER = "devkashaniqbal";

type GithubEvent = {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: { commits?: { message: string }[]; ref_type?: string; action?: string };
};

function describeEvent(event: GithubEvent): string | null {
  const repo = event.repo.name.split("/")[1] ?? event.repo.name;
  switch (event.type) {
    case "PushEvent": {
      const n = event.payload?.commits?.length;
      if (!n) return `Pushed to ${repo}`;
      return `Pushed ${n} commit${n === 1 ? "" : "s"} to ${repo}`;
    }
    case "CreateEvent":
      if (event.payload?.ref_type === "repository") return `Created ${repo}`;
      if (event.payload?.ref_type === "branch") return `New branch on ${repo}`;
      return null;
    case "PullRequestEvent":
      return `${event.payload?.action === "opened" ? "Opened" : "Updated"} a pull request on ${repo}`;
    case "IssuesEvent":
      return `${event.payload?.action === "opened" ? "Opened" : "Updated"} an issue on ${repo}`;
    case "ReleaseEvent":
      return `Published a release on ${repo}`;
    default:
      return null;
  }
}

function timeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diffMs / 3_600_000);
  if (hours < 1) return "just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

async function getActivity() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/events/public?per_page=30`,
      { next: { revalidate: 1800 }, headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) return [];
    const events: GithubEvent[] = await res.json();
    const items: { text: string; date: string }[] = [];
    for (const event of events) {
      const text = describeEvent(event);
      if (text) items.push({ text, date: event.created_at });
      if (items.length >= 5) break;
    }
    return items;
  } catch {
    return [];
  }
}

export default async function AgencyActivity() {
  const items = await getActivity();
  if (items.length === 0) return null;

  return (
    <section className="relative border-t border-bold-line bg-bold-bg py-16 sm:py-20">
      <div className={WRAP}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="font-sans text-[clamp(1.6rem,3vw,2.2rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
              Still building, right now
            </h2>
            <p className="mt-2 text-[13.5px] text-bold-ink-dim">
              Live from GitHub — not a portfolio that stopped moving.
            </p>
          </div>
          <Link
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] font-semibold uppercase tracking-wide text-bold-lime hover:opacity-80"
          >
            View GitHub →
          </Link>
        </div>

        <ul className="mt-10 divide-y divide-bold-line-strong border-y border-bold-line-strong">
          {items.map((item, i) => (
            <li key={i} className="flex items-center justify-between gap-6 py-4">
              <span className="flex items-center gap-3 text-[14.5px] text-bold-ink">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-bold-lime" />
                {item.text}
              </span>
              <span className="shrink-0 text-[12.5px] text-bold-ink-dim">{timeAgo(item.date)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
