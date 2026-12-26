import { NextResponse } from "next/server";
import { STATUS_SITES } from "@/lib/content";

export const revalidate = 300;

async function ping(url: string) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  const start = Date.now();
  try {
    const res = await fetch(url, {
      method: "GET",
      signal: controller.signal,
      redirect: "follow",
      cache: "no-store",
    });
    return { up: res.status < 500, latencyMs: Date.now() - start };
  } catch {
    return { up: false, latencyMs: null };
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  const results = await Promise.all(
    STATUS_SITES.map(async (site) => ({
      name: site.name,
      url: site.url,
      ...(await ping(site.url)),
    }))
  );
  return NextResponse.json({ results, checkedAt: new Date().toISOString() });
}
