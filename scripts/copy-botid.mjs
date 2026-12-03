// The public pages are plain HTML, so the browser loads the BotID and Vercel Analytics
// clients from public/. Runs before every build to keep those copies in step with the
// installed packages.
import fs from 'node:fs';

fs.mkdirSync('public/vendor', { recursive: true });
for (const [from, to] of [
  ['node_modules/botid/dist/client/core/index.mjs', 'public/vendor/botid-client.mjs'],
  ['node_modules/@vercel/analytics/dist/index.mjs', 'public/vendor/vercel-analytics.mjs'],
]) {
  // The packages expect a bundler to fill in NODE_ENV; there is none here.
  fs.writeFileSync(to, fs.readFileSync(from, 'utf8').replaceAll('process.env.NODE_ENV', '"production"'));
}
