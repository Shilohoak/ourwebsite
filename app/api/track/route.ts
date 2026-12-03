import { db, hasDatabase } from '../../../lib/db';
import { sawVisitor, visitorLeft } from '../../../lib/live-visitors';
import { addHit, clientIp, isLimited } from '../../../lib/rate-limit';

// Receives events from public/site-track.js. Stores no IP address, cookie or user agent string.
const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|pingdom|uptime|monitor/i;

function device(ua: string) {
  if (/ipad|tablet|(android(?!.*mobile))/i.test(ua)) return 'tablet';
  if (/mobi|iphone|android/i.test(ua)) return 'mobile';
  return 'desktop';
}

const WINDOW = 60_000;
const MAX_PER_WINDOW = 60;

// Browsers always send Origin with a POST, so a missing or foreign one is a script.
function sameSite(origin: string | null, host: string | null) {
  try {
    return Boolean(origin && host && new URL(origin).host === host);
  } catch {
    return false;
  }
}

const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');

export async function POST(request: Request) {
  const ua = request.headers.get('user-agent') ?? '';
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  // Local runs and preview deployments share the live database, so only the live site is counted.
  if (process.env.NODE_ENV !== 'production' || process.env.VERCEL_ENV === 'preview') return new Response(null, { status: 204 });
  // Only accept beacons sent by pages on this site.
  if (!hasDatabase() || BOTS.test(ua) || !sameSite(origin, host)) {
    return new Response(null, { status: 204 });
  }
  const key = 'track:' + clientIp(request.headers);
  if (isLimited(key, MAX_PER_WINDOW, WINDOW)) return new Response(null, { status: 429 });
  addHit(key, WINDOW);
  if (Number(request.headers.get('content-length') ?? 0) > 2000) return new Response(null, { status: 413 });
  const raw = await request.text();
  if (raw.length > 2000) return new Response(null, { status: 413 });
  let event: Record<string, unknown>;
  try {
    event = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  // Live-visitor pings carry only a random ID for the open page.
  if (event.type === 'ping' || event.type === 'leave') {
    const id = clip(event.id, 40);
    if (!/^[a-z0-9]{8,40}$/.test(id)) return new Response(null, { status: 400 });
    await (event.type === 'ping' ? sawVisitor(id) : visitorLeft(id));
    return new Response(null, { status: 204 });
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
