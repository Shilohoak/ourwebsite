import 'server-only';
import crypto from 'node:crypto';

// Google Search Console API via a service account (no SDK).
// GSC_CLIENT_EMAIL / GSC_PRIVATE_KEY: the service account's JSON key fields.
// GSC_SITE_URL: the property, e.g. "sc-domain:shilohoak.health" or "https://www.shilohoak.health/".
// The service account's email must be added as a user on that property in Search Console.

export type GscRow = { keys: string[]; clicks: number; impressions: number; ctr: number; position: number };
export type GscTotals = { clicks: number; impressions: number; ctr: number; position: number };

export function searchConsoleConfigured() {
  return Boolean(process.env.GSC_CLIENT_EMAIL && process.env.GSC_PRIVATE_KEY);
}

export function siteUrl() {
  return process.env.GSC_SITE_URL || 'sc-domain:shilohoak.health';
}

let token: { value: string; expires: number } | null = null;

async function accessToken() {
  if (token && token.expires > Date.now() + 60_000) return token.value;
  const email = process.env.GSC_CLIENT_EMAIL!;
  // Env vars usually carry the key's newlines as "\n".
  const key = process.env.GSC_PRIVATE_KEY!.replace(/\\n/g, '\n');
  const now = Math.floor(Date.now() / 1000);
  const enc = (v: object) => Buffer.from(JSON.stringify(v)).toString('base64url');
  const unsigned = `${enc({ alg: 'RS256', typ: 'JWT' })}.${enc({
    iss: email,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = crypto.createSign('RSA-SHA256').update(unsigned).sign(key, 'base64url');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${signature}` }),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Google sign-in failed (${res.status}): ${await res.text()}`);
  const data = (await res.json()) as { access_token: string; expires_in: number };
  token = { value: data.access_token, expires: Date.now() + data.expires_in * 1000 };
  return token.value;
}

async function query(body: Record<string, unknown>): Promise<GscRow[]> {
  const res = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl())}/searchAnalytics/query`,
    {
      method: 'POST',
      headers: { authorization: `Bearer ${await accessToken()}`, 'content-type': 'application/json' },
      body: JSON.stringify({ dataState: 'all', ...body }),
      // Search data is 2-3 days behind; an hour of caching costs nothing.
      next: { revalidate: 3600 },
    },
  );
  if (!res.ok) {
    const text = await res.text();
    if (res.status === 403) {
      throw new Error(`No access to ${siteUrl()}. Add ${process.env.GSC_CLIENT_EMAIL} as a user on that property in Search Console. (${text})`);
    }
    throw new Error(`Search Console request failed (${res.status}): ${text}`);
  }
  return ((await res.json()) as { rows?: GscRow[] }).rows ?? [];
}

const day = (d: Date) => d.toISOString().slice(0, 10);

// Search Console data lags; ranges end 2 days ago so the last day isn't half empty.
export function ranges(days: number) {
  const end = new Date(Date.now() - 2 * 86_400_000);
  const start = new Date(end.getTime() - (days - 1) * 86_400_000);
  const prevEnd = new Date(start.getTime() - 86_400_000);
  const prevStart = new Date(prevEnd.getTime() - (days - 1) * 86_400_000);
  return { start: day(start), end: day(end), prevStart: day(prevStart), prevEnd: day(prevEnd) };
}

function totals(rows: GscRow[]): GscTotals {
  const row = rows[0];
  return row
    ? { clicks: row.clicks, impressions: row.impressions, ctr: row.ctr, position: row.position }
    : { clicks: 0, impressions: 0, ctr: 0, position: 0 };
}

export async function searchReport(days: number) {
  const r = ranges(days);
  const span = { startDate: r.start, endDate: r.end };
  const [current, previous, daily, queries, pages, devices, countries] = await Promise.all([
    query(span),
    query({ startDate: r.prevStart, endDate: r.prevEnd }),
    query({ ...span, dimensions: ['date'], rowLimit: 500 }),
    query({ ...span, dimensions: ['query'], rowLimit: 25 }),
    query({ ...span, dimensions: ['page'], rowLimit: 50 }),
    query({ ...span, dimensions: ['device'] }),
    query({ ...span, dimensions: ['country'], rowLimit: 10 }),
  ]);
  return {
    range: r,
    totals: totals(current),
    previous: totals(previous),
    daily: daily.map((row) => ({ date: row.keys[0], clicks: row.clicks, impressions: row.impressions })),
    queries,
    pages,
    devices,
    countries,
  };
}

export type SearchReport = Awaited<ReturnType<typeof searchReport>>;
