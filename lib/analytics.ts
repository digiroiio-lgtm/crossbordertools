import { Redis } from "@upstash/redis";

/**
 * Anonymous, cookieless counters in Upstash Redis (no IP, no email — only tool, page, country code and
 * scrubbed search text). Does nothing when the store isn't connected, so the site never depends on it.
 */
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
export const redis = url && token ? new Redis({ url, token }) : null;
export const analyticsEnabled = !!redis;

export type Dim = "click" | "src" | "country" | "search" | "nomatch" | "rec" | "helpful" | "missing";
const TTL = 60 * 60 * 24 * 90;
const day = (d = new Date()) => d.toISOString().slice(0, 10);
const key = (dim: Dim, d: string) => `d:${d}:${dim}`;
const clean = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim().slice(0, 120);

/** Add 1 to each (dimension, field) pair for today. */
export async function track(items: [Dim, string | null | undefined][]): Promise<void> {
  if (!redis) return;
  const d = day();
  const p = redis.pipeline();
  const dims = new Set<Dim>();
  for (const [dim, field] of items) {
    if (!field) continue;
    p.hincrby(key(dim, d), clean(field), 1);
    dims.add(dim);
  }
  if (!dims.size) return;
  for (const dim of dims) p.expire(key(dim, d), TTL);
  try { await p.exec(); } catch (e) { console.error("analytics_error", String(e)); }
}

/** Summed counts for the last `days` days, highest first. */
export async function totals(dim: Dim, days: number): Promise<[string, number][]> {
  if (!redis) return [];
  const now = Date.now();
  const p = redis.pipeline();
  for (let i = 0; i < days; i++) p.hgetall(key(dim, day(new Date(now - i * 864e5))));
  const rows = (await p.exec()) as (Record<string, number | string> | null)[];
  const sum = new Map<string, number>();
  for (const r of rows) for (const [k, v] of Object.entries(r ?? {})) sum.set(k, (sum.get(k) ?? 0) + Number(v));
  return [...sum.entries()].sort((a, b) => b[1] - a[1]);
}
