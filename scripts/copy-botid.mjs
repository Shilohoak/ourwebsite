// The public pages are plain HTML, so the browser loads BotID's client from public/.
// Runs before every build to keep that copy in step with the installed package.
import fs from 'node:fs';

fs.mkdirSync('public/vendor', { recursive: true });
// The package expects a bundler to fill in NODE_ENV; there is none here.
const source = fs.readFileSync('node_modules/botid/dist/client/core/index.mjs', 'utf8');
fs.writeFileSync('public/vendor/botid-client.mjs', source.replaceAll('process.env.NODE_ENV', '"production"'));
