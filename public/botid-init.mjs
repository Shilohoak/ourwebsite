// Vercel BotID: adds an invisible human check to form submissions (verified in app/api/contact/route.ts).
import { initBotId } from '/vendor/botid-client.mjs';

// BotID's endpoints only exist on Vercel, so local previews skip it.
if (!['localhost', '127.0.0.1'].includes(location.hostname)) {
  initBotId({ protect: [{ path: '/api/contact/', method: 'POST' }] });
}
