import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const publicDir = path.join(process.cwd(), 'public');

// Master source: download the 512x512 master from Cloudinary or read local
async function getMasterImage() {
  const localJpg = path.join(process.cwd(), 'archive/tailwind-rebuild/public-images/cropped-OAK-LOGO1-05-1.jpg');
  try {
    const res = await fetch('https://res.cloudinary.com/de4eej69n/images/f_auto,q_auto/v1759166901/cropped-OAK-LOGO1-05-1/cropped-OAK-LOGO1-05-1.jpg');
    if (res.ok) {
      console.log('Downloaded 512x512 master image from Cloudinary');
      return Buffer.from(await res.arrayBuffer());
    }
  } catch (e) {
    console.log('Failed fetching from Cloudinary, falling back to local file:', e.message);
  }
  return fs.readFileSync(localJpg);
}

async function generate() {
  const master = await getMasterImage();

  // 1. Generate PNGs of exact sizes
  const sizes = [
    { name: 'favicon-48x48.png', size: 48 },
    { name: 'favicon-96x96.png', size: 96 },
    { name: 'favicon-192x192.png', size: 192 },
    { name: 'favicon-512x512.png', size: 512 },
    { name: 'apple-touch-icon.png', size: 180 },
  ];

  for (const { name, size } of sizes) {
    const outPath = path.join(publicDir, name);
    await sharp(master)
      .resize(size, size, { fit: 'cover' })
      .png({ quality: 95 })
      .toFile(outPath);
    console.log(`Generated ${name} (${size}x${size})`);
  }

  // 2. Generate site.webmanifest
  const manifest = {
    name: 'Shiloh Oak Behavioral Health',
    short_name: 'Shiloh Oak',
    icons: [
      { src: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/favicon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    theme_color: '#4a6741',
    background_color: '#f4eee7',
    display: 'standalone',
  };
  fs.writeFileSync(path.join(publicDir, 'site.webmanifest'), JSON.stringify(manifest, null, 2));
  console.log('Generated public/site.webmanifest');
}

generate().catch(err => {
  console.error('Favicon generation error:', err);
  process.exit(1);
});
