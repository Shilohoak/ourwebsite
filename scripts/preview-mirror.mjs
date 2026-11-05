// Standalone preview of the mirrored site. Uses no .next folder, so it cannot
// clash with a running `next dev`.   Run: node scripts/preview-mirror.mjs [port]
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createChallenge, handleContact, MAX_BODY_BYTES } from '../lib/contact-mail.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HTML = path.join(ROOT, 'site-html');
const PUBLIC = path.join(ROOT, 'public');
const PORT = Number(process.argv[2] || 3200);

try {
  process.loadEnvFile(path.join(ROOT, '.env.local'));
} catch {
  // No .env.local yet: the contact form reports that it is not configured.
}

const TYPES = {
  '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject', '.mp4': 'video/mp4',
};

function send(res, status, type, body) {
  res.writeHead(status, { 'content-type': type });
  res.end(body);
}

http.createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://x');
  const clean = decodeURIComponent(pathname);

  if (clean.replace(/\/$/, '') === '/api/contact/challenge') {
    const { status, body } = createChallenge();
    return send(res, status, 'application/json', JSON.stringify(body));
  }

  if (clean.replace(/\/$/, '') === '/api/contact' && req.method === 'POST') {
    let raw = '';
    req.on('data', (chunk) => { if (raw.length <= MAX_BODY_BYTES) raw += chunk; });
    req.on('end', async () => {
      const { status, body } = await handleContact(raw, {
        ip: req.socket.remoteAddress,
        origin: req.headers.origin,
        host: req.headers.host,
        contentType: req.headers['content-type'],
      });
      send(res, status, 'application/json', JSON.stringify(body));
    });
    return;
  }

  if (clean === '/wp-json/bit-assist/v1/iframe') {
    return send(res, 200, 'text/html', fs.readFileSync(path.join(HTML, '_bit-assist-iframe.html')));
  }
  if (clean === '/wp-json/bit-assist/v1/bitAssistWidget') {
    return send(res, 200, 'application/json', fs.readFileSync(path.join(HTML, '_bit-assist-widget.json')));
  }
  if (clean === '/free-consult' || clean === '/free-consult/') {
    res.writeHead(301, { location: '/free-consultation/' });
    return res.end();
  }

  const file = path.join(PUBLIC, clean);
  if (file.startsWith(PUBLIC) && path.extname(clean) && fs.existsSync(file) && fs.statSync(file).isFile()) {
    return send(res, 200, TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', fs.readFileSync(file));
  }

  const slug = clean.replace(/^\/|\/$/g, '');
  const page = path.join(HTML, (slug || 'index').replace(/\//g, '__') + '.html');
  if (!path.basename(page).startsWith('_') && fs.existsSync(page)) {
    if (slug && !clean.endsWith('/')) {
      res.writeHead(301, { location: clean + '/' });
      return res.end();
    }
    return send(res, 200, 'text/html; charset=utf-8', fs.readFileSync(page));
  }
  console.log('404', clean);
  return send(res, 404, 'text/html; charset=utf-8', fs.readFileSync(path.join(HTML, '_404.html')));
}).listen(PORT, () => console.log(`Mirror preview: http://127.0.0.1:${PORT}`));
