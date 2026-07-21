/**
 * Best-effort in-memory rate limiter (per key, sliding window).
 *
 * Vercel Functions reuse instances under Fluid Compute, so this reliably catches
 * bursts hitting the same warm instance. It is NOT shared across instances; for
 * strong, global guarantees back it with a store like Upstash Redis.
 */
const hits = new Map<string, number[]>();

/** Returns true if the call is allowed, false if the key is over its limit. */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }

  recent.push(now);
  hits.set(key, recent);
  return true;
}
