import { NextResponse } from "next/server";
import { appendFile, mkdir } from "fs/promises";
import path from "path";

export const runtime = "nodejs";

/**
 * Newsletter signup.
 *
 * Provider: set BUTTONDOWN_API_KEY in .env.local (and your host's env) and
 * signups go straight to Buttondown. Without a key, signups are appended to
 * .data/subscribers.jsonl — fine for local dev, not for serverless hosting,
 * where the route returns 503 instead of silently losing emails.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// tiny in-memory limiter: 5 attempts / 10 min / IP (per server instance)
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function fail(message: string, status: number) {
  return NextResponse.json({ ok: false, message }, { status });
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return fail("Too many attempts. Try again in a few minutes.", 429);

  let body: { email?: unknown; source?: unknown; website?: unknown };
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  // honeypot: real users never fill this; bots do. Pretend it worked.
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const source = typeof body.source === "string" ? body.source.slice(0, 40) : "site";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return fail("Please enter a valid email address.", 400);
  }

  const key = process.env.BUTTONDOWN_API_KEY;

  if (key) {
    try {
      const res = await fetch("https://api.buttondown.com/v1/subscribers", {
        method: "POST",
        headers: {
          Authorization: `Token ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email_address: email, tags: [source] }),
      });
      if (res.ok) return NextResponse.json({ ok: true });

      const text = await res.text();
      // already subscribed → treat as success, don't leak list membership
      if (res.status === 400 || res.status === 409) {
        if (/already|exists|subscribed/i.test(text)) {
          return NextResponse.json({ ok: true });
        }
        return fail("That email address was rejected. Try another.", 400);
      }
      console.error("[subscribe] buttondown", res.status, text);
      return fail("Couldn't subscribe right now. Please try again shortly.", 502);
    } catch (err) {
      console.error("[subscribe] buttondown fetch failed", err);
      return fail("Couldn't subscribe right now. Please try again shortly.", 502);
    }
  }

  // no provider configured → local file (dev only)
  if (process.env.NODE_ENV === "production") {
    console.error("[subscribe] BUTTONDOWN_API_KEY is not set");
    return fail("Newsletter isn't configured yet. Please try again later.", 503);
  }
  try {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, "subscribers.jsonl"),
      JSON.stringify({ email, source, at: new Date().toISOString() }) + "\n"
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[subscribe] file write failed", err);
    return fail("Couldn't save your signup. Please try again.", 500);
  }
}
