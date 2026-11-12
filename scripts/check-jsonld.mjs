import fs from 'node:fs';
import path from 'node:path';

function checkDirectory(dirName) {
  const dir = path.join(process.cwd(), dirName);
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.html'));
  console.log(`\n=== Checking ${dirName} (${files.length} html files) ===`);

  let errorCount = 0;

  for (const file of files) {
    const filePath = path.join(dir, file);
    const content = fs.readFileSync(filePath, 'utf8');

    const scriptRegex = /<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    let match;
    let idx = 0;

    while ((match = scriptRegex.exec(content)) !== null) {
      idx++;
      const raw = match[1];
      try {
        JSON.parse(raw);
      } catch (err) {
        errorCount++;
        console.error(`\n❌ ERROR in ${file} (ld+json script #${idx}):`);
        console.error(err.message);

        const posMatch = err.message.match(/position (\d+)/);
        if (posMatch) {
          const pos = parseInt(posMatch[1], 10);
          const start = Math.max(0, pos - 80);
          const end = Math.min(raw.length, pos + 80);
          console.error('--- Snippet around position ' + pos + ' ---');
          console.error(raw.slice(start, pos) + ' >>>[HERE]<<< ' + raw.slice(pos, end));
          console.error('-------------------------------------------');
        } else {
          console.error('--- Full raw script ---');
          console.error(raw);
        }
      }
    }
  }

  if (errorCount === 0) {
    console.log(`✅ All JSON-LD blocks in ${dirName} parsed without errors!`);
  } else {
    console.log(`Found ${errorCount} JSON-LD errors in ${dirName}.`);
  }
}

checkDirectory('site-html');
checkDirectory('wp-source');
