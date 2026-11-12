import fs from 'node:fs';
import path from 'node:path';

const htmlDir = path.join(process.cwd(), 'site-html');
const files = fs.readdirSync(htmlDir).filter((f) => f.endsWith('.html') && !f.startsWith('_'));

console.log(`\n=================== DETAILED PAGE-BY-PAGE SEO AUDIT ===================\n`);

for (const file of files) {
  const content = fs.readFileSync(path.join(htmlDir, file), 'utf8');

  const title = content.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() || 'MISSING';
  const desc = content.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']/i)?.[1]?.trim() || 'MISSING';
  const canonical = content.match(/<link\s+rel=["']canonical["']\s+href=["']([\s\S]*?)["']/i)?.[1]?.trim() || 'MISSING';
  const robots = content.match(/<meta\s+name=["']robots["']\s+content=["']([\s\S]*?)["']/i)?.[1]?.trim() || 'default (index)';
  
  const ogTitle = content.match(/<meta\s+property=["']og:title["']\s+content=["']([\s\S]*?)["']/i)?.[1]?.trim();
  const ogDesc = content.match(/<meta\s+property=["']og:description["']\s+content=["']([\s\S]*?)["']/i)?.[1]?.trim();
  const ogImg = content.match(/<meta\s+property=["']og:image["']\s+content=["']([\s\S]*?)["']/i)?.[1]?.trim();
  const ogUrl = content.match(/<meta\s+property=["']og:url["']\s+content=["']([\s\S]*?)["']/i)?.[1]?.trim();

  const twCard = content.match(/<meta\s+name=["']twitter:card["']\s+content=["']([\s\S]*?)["']/i)?.[1]?.trim();
  const twImg = content.match(/<meta\s+name=["']twitter:image["']\s+content=["']([\s\S]*?)["']/i)?.[1]?.trim();

  console.log(`📄 Page: ${file}`);
  console.log(`   Title:       ${title}`);
  console.log(`   Description: ${desc}`);
  console.log(`   Canonical:   ${canonical}`);
  console.log(`   Robots:      ${robots}`);
  console.log(`   OpenGraph:   Title=${ogTitle ? '✓' : '✗'} | Desc=${ogDesc ? '✓' : '✗'} | Image=${ogImg ? ogImg.slice(0, 50) + '...' : '✗'} | Url=${ogUrl ? '✓' : '✗'}`);
  console.log(`   Twitter:     Card=${twCard || '✗'} | Image=${twImg ? '✓' : '✗'}`);
  console.log('');
}
