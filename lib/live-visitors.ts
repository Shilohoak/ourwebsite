import 'server-only';
import { db } from './db';

// Who has the website on screen right now. public/site-track.js sends a ping every 30 seconds
// with a random ID that lasts only as long as the page is open. Nothing else is stored.

export async function sawVisitor(id: string) {
  await db()`INSERT INTO live_visitors (id) VALUES (${id}) ON CONFLICT (id) DO UPDATE SET seen_at = now()`;
  await db()`DELETE FROM live_visitors WHERE seen_at < now() - interval '5 minutes'`;
}

export async function visitorLeft(id: string) {
  await db()`DELETE FROM live_visitors WHERE id = ${id}`;
}

// A page that stops pinging (closed without saying so) drops off after 75 seconds.
export async function liveVisitorCount() {
  const [row] = await db()`SELECT count(*) AS live FROM live_visitors WHERE seen_at > now() - interval '75 seconds'`;
  return Number(row.live);
}
