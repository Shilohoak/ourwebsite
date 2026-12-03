import 'server-only';
import { db } from './db';

// Queries over the first-party `events` table (filled by public/site-track.js).

const n = (v: unknown) => Number(v ?? 0);

export async function siteTotals(days: number) {
  // Current period vs the one before it, in one scan.
  const [row] = await db()`
    WITH e AS (
      SELECT type, cta, at >= current_date - (${days}::int - 1) AS current
      FROM events WHERE at >= current_date - (${days * 2}::int - 1)
    )
    SELECT
      count(*) FILTER (WHERE current AND type = 'view') AS views,
      count(*) FILTER (WHERE current AND type = 'click') AS clicks,
      count(*) FILTER (WHERE current AND type = 'click' AND cta) AS cta_clicks,
      count(*) FILTER (WHERE NOT current AND type = 'view') AS prev_views,
      count(*) FILTER (WHERE NOT current AND type = 'click' AND cta) AS prev_cta_clicks
    FROM e`;
  return {
    views: n(row.views),
    clicks: n(row.clicks),
    ctaClicks: n(row.cta_clicks),
    prevViews: n(row.prev_views),
    prevCtaClicks: n(row.prev_cta_clicks),
  };
}

export async function dailySeries(days: number, path?: string) {
  const rows = await db()`
    SELECT to_char(d, 'YYYY-MM-DD') AS day,
      count(e.*) FILTER (WHERE e.type = 'view') AS views,
      count(e.*) FILTER (WHERE e.type = 'click') AS clicks,
      count(e.*) FILTER (WHERE e.type = 'click' AND e.cta) AS cta_clicks
    FROM generate_series(current_date - (${days} - 1), current_date, interval '1 day') AS d
    LEFT JOIN events e ON e.at >= d AND e.at < d + interval '1 day' AND (${path ?? null}::text IS NULL OR e.path = ${path ?? null})
    GROUP BY d ORDER BY d`;
  return rows.map((r) => ({
    date: String(r.day),
    views: n(r.views),
    clicks: n(r.clicks),
    ctaClicks: n(r.cta_clicks),
  }));
}

export type PageStats = { path: string; views: number; clicks: number; ctaClicks: number };

export async function pageStats(days: number): Promise<PageStats[]> {
  const rows = await db()`
    SELECT path,
      count(*) FILTER (WHERE type = 'view') AS views,
      count(*) FILTER (WHERE type = 'click') AS clicks,
      count(*) FILTER (WHERE type = 'click' AND cta) AS cta_clicks
    FROM events WHERE at >= current_date - (${days}::int - 1)
    GROUP BY path ORDER BY views DESC, clicks DESC LIMIT 200`;
  return rows.map((r) => ({ path: String(r.path), views: n(r.views), clicks: n(r.clicks), ctaClicks: n(r.cta_clicks) }));
}

export type ElementStats = { label: string; href: string; cta: boolean; clicks: number; pages: number; path?: string };

// The most-clicked elements, on one page or across the site.
export async function topElements(days: number, opts: { path?: string; ctaOnly?: boolean; limit?: number } = {}): Promise<ElementStats[]> {
  const rows = await db()`
    SELECT label, href, bool_or(cta) AS cta, count(*) AS clicks, count(DISTINCT path) AS pages,
      CASE WHEN count(DISTINCT path) = 1 THEN min(path) END AS path
    FROM events
    WHERE type = 'click' AND at >= current_date - (${days}::int - 1)
      AND (${opts.path ?? null}::text IS NULL OR path = ${opts.path ?? null})
      AND (${opts.ctaOnly ?? false} = false OR cta)
    GROUP BY label, href ORDER BY clicks DESC LIMIT ${opts.limit ?? 50}`;
  return rows.map((r) => ({
    label: String(r.label),
    href: String(r.href),
    cta: Boolean(r.cta),
    clicks: n(r.clicks),
    pages: n(r.pages),
    path: r.path ? String(r.path) : undefined,
  }));
}

export async function breakdown(days: number, column: 'device' | 'referrer_host', path?: string) {
  const rows =
    column === 'device'
      ? await db()`SELECT device AS key, count(*) AS views FROM events
          WHERE type = 'view' AND at >= current_date - (${days}::int - 1)
            AND (${path ?? null}::text IS NULL OR path = ${path ?? null})
          GROUP BY device ORDER BY views DESC`
      : await db()`SELECT referrer_host AS key, count(*) AS views FROM events
          WHERE type = 'view' AND referrer_host <> '' AND at >= current_date - (${days}::int - 1)
            AND (${path ?? null}::text IS NULL OR path = ${path ?? null})
          GROUP BY referrer_host ORDER BY views DESC LIMIT 10`;
  return rows.map((r) => ({ key: String(r.key || 'unknown'), views: n(r.views) }));
}

// Since the 1st of this month: views in total and on published blog posts, and CTA clicks.
export async function monthViews() {
  const [row] = await db()`
    SELECT
      count(*) FILTER (WHERE e.type = 'view') AS views,
      count(p.slug) FILTER (WHERE e.type = 'view') AS post_views,
      count(*) FILTER (WHERE e.type = 'click' AND e.cta) AS cta_clicks
    FROM events e LEFT JOIN posts p ON p.status = 'published' AND e.path = '/' || p.slug || '/'
    WHERE e.at >= date_trunc('month', current_date)`;
  return { views: n(row.views), postViews: n(row.post_views), ctaClicks: n(row.cta_clicks) };
}
