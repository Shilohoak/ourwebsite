// Small in-memory limiter. Each serverless instance counts separately, so it only slows abuse down;
// the hard limit belongs in Vercel Firewall (see README "Security and bot protection").
const hits = new Map<string, { count: number; resetAt: number }>();

export function clientIp(headers: { get(name: string): string | null }) {
  return headers.get('x-real-ip') ?? headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
}

function entry(key: string, windowMs: number) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (now > v.resetAt) hits.delete(k);
  let found = hits.get(key);
  if (!found || now > found.resetAt) hits.set(key, (found = { count: 0, resetAt: now + windowMs }));
  return found;
}

export const isLimited = (key: string, max: number, windowMs: number) => entry(key, windowMs).count >= max;
export const addHit = (key: string, windowMs: number) => void entry(key, windowMs).count++;
export const clearHits = (key: string) => void hits.delete(key);
