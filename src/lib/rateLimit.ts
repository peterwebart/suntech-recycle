/**
 * Small in-memory rate limiter for the form endpoints. It runs per Node
 * process, which is enough to blunt scripted floods against a single
 * container; it is not a substitute for edge rate limiting.
 */
const buckets = new Map<string, number[]>();

export function rateLimited(key: string | null, limit = 8, windowMs = 10 * 60 * 1000): boolean {
  // Without an identifiable client there is no fair bucket: never block.
  if (!key) return false;
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) if (!v.some((t) => now - t < windowMs)) buckets.delete(k);
  }
  return hits.length > limit;
}

/** Client IP from the reverse proxy headers, or null when none is present. */
export function clientKey(req: Request, scope: string): string | null {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip")?.trim();
  return ip ? `${scope}:${ip}` : null;
}
