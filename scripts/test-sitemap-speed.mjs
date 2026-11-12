import fs from 'node:fs';

const BASE_URL = 'http://localhost:3000';
const sitemapXml = await (await fetch(`${BASE_URL}/sitemap.xml`)).text();

// Extract all <loc> URLs
const urls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);

console.log(`\n================ SITEMAP AUDIT (${urls.length} URLs) ================`);

let allSuccess = true;

for (const fullUrl of urls) {
  const urlObj = new URL(fullUrl);
  const localUrl = `${BASE_URL}${urlObj.pathname}`;
  const start = performance.now();
  
  try {
    const res = await fetch(localUrl);
    const duration = Math.round(performance.now() - start);
    const body = await res.text();
    
    // Check status
    const statusOk = res.status === 200;
    
    // Check canonical tag
    const canonicalMatch = body.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
    const canonical = canonicalMatch ? canonicalMatch[1] : null;
    const canonicalOk = canonical === fullUrl;
    
    // Check JSON-LD
    const jsonLdMatches = [...body.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    let jsonLdOk = true;
    for (const match of jsonLdMatches) {
      try {
        JSON.parse(match[1]);
      } catch {
        jsonLdOk = false;
      }
    }
    
    // Check robots
    const isNoIndex = /<meta\s+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(body);

    const ok = statusOk && canonicalOk && jsonLdOk && !isNoIndex;
    if (!ok) allSuccess = false;

    console.log(
      `${ok ? '✅' : '❌'} [${res.status}] ${urlObj.pathname.padEnd(65)} ` +
      `${duration}ms | Canonical: ${canonicalOk ? 'OK' : 'MISMATCH (' + canonical + ')'} | ` +
      `JSON-LD: ${jsonLdMatches.length} blocks (${jsonLdOk ? 'valid' : 'INVALID'}) | ` +
      `Robots: ${isNoIndex ? 'NOINDEX!' : 'index'}`
    );
  } catch (err) {
    allSuccess = false;
    console.error(`❌ ERROR fetching ${localUrl}:`, err.message);
  }
}

// Test legacy sitemap redirects
console.log('\n================ SITEMAP REDIRECTS AUDIT ================');
const legacySitemaps = ['/sitemap_index.xml', '/page-sitemap.xml', '/post-sitemap.xml', '/category-sitemap.xml', '/wp-sitemap.xml', '/free-consult'];
for (const path of legacySitemaps) {
  const res = await fetch(`${BASE_URL}${path}`, { redirect: 'manual' });
  const location = res.headers.get('location');
  const ok = res.status === 308 || res.status === 301 || res.status === 307;
  console.log(`${ok ? '✅' : '❌'} [${res.status}] ${path} -> ${location}`);
}

// Test robots.txt
console.log('\n================ ROBOTS.TXT AUDIT ================');
const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
const robotsText = await robotsRes.text();
console.log(`Status: ${robotsRes.status}`);
console.log(robotsText.trim());
console.log(`Cache-Control: ${robotsRes.headers.get('cache-control')}`);
console.log(`Vercel-CDN-Cache-Control: ${robotsRes.headers.get('vercel-cdn-cache-control')}`);

console.log('\nAudit complete.');
