import { db, hasDatabase } from '../../../lib/db';

// Receives events from public/site-track.js. Stores no IP address, cookie or user agent string.
const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|pingdom|uptime|monitor/i;

function device(ua: string) {
  if (/ipad|tablet|(android(?!.*mobile))/i.test(ua)) return 'tablet';
  if (/mobi|iphone|android/i.test(ua)) return 'mobile';
  return 'desktop';
}

const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');

export async function POST(request: Request) {
  const ua = request.headers.get('user-agent') ?? '';
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  // Only accept beacons sent by pages on this site.
  if (!hasDatabase() || BOTS.test(ua) || (origin && host && new URL(origin).host !== host)) {
    return new Response(null, { status: 204 });
  }
  const raw = await request.text();
  if (raw.length > 2000) return new Response(null, { status: 413 });
  let event: Record<string, unknown>;
  try {
    event = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  const type = event.type === 'view' || event.type === 'click' ? event.type : null;
  const path = clip(event.path, 300);
  if (!type || !path.startsWith('/') || path.startsWith('/admin')) return new Response(null, { status: 400 });

  await db()`
    INSERT INTO events (type, path, label, href, cta, device, referrer_host)
    VALUES (${type}, ${path}, ${clip(event.label, 120)}, ${clip(event.href, 300)}, ${event.cta === true},
            ${device(ua)}, ${clip(event.referrer, 120)})`;
  return new Response(null, { status: 204 });
}
