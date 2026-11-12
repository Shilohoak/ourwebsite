import 'server-only';
import { Files } from 'files-sdk';
import { neon as neonStorage } from 'files-sdk/neon';
import { db } from './db';

// Brand kit for /admin/assets/: colors and social profiles in Postgres (brand_settings),
// uploaded files in the Neon Object Storage bucket "assets" (indexed in the assets table).

export type BrandColor = { name: string; hex: string; usage: string };
export type SocialProfile = { network: string; url: string };
export type AssetKind = 'logo' | 'favicon' | 'image' | 'document' | 'other';
export type Asset = { id: number; object_key: string; name: string; kind: AssetKind; content_type: string; size_bytes: number; created_at: string };

// The site's own theme colors (Astra global colors in site-html), used until someone edits them.
export const DEFAULT_COLORS: BrandColor[] = [
  { name: 'Oak green', hex: '#3e5e49', usage: 'Primary: buttons, links, headings accents' },
  { name: 'Ink', hex: '#1b1f29', usage: 'Headings and dark text' },
  { name: 'Slate', hex: '#434856', usage: 'Body text' },
  { name: 'Cream', hex: '#f4eee7', usage: 'Section backgrounds' },
  { name: 'Peach', hex: '#ffbc7d', usage: 'Highlights' },
  { name: 'White', hex: '#ffffff', usage: 'Page background' },
];

// Links found on the current site.
export const DEFAULT_SOCIAL: SocialProfile[] = [
  { network: 'Facebook', url: 'https://www.facebook.com/share/18PCb7h5bf/?mibextid=wwXIfr' },
  { network: 'Instagram', url: 'https://www.instagram.com/shilohoakbh' },
];

export const SOCIAL_NETWORKS = ['Facebook', 'Instagram', 'LinkedIn', 'X (Twitter)', 'YouTube', 'TikTok', 'Google Business', 'Psychology Today', 'Other'];

export const LOGO_URL =
  'https://res.cloudinary.com/de4eej69n/images/f_auto,q_auto/v1771334534/Logo_299074904/Logo_299074904.png?_i=AA';

export const FAVICONS = [
  { src: '/favicon.ico', label: 'favicon.ico', size: 'multi-size' },
  { src: '/favicon-48x48.png', label: 'favicon-48x48.png', size: '48 × 48' },
  { src: '/favicon-96x96.png', label: 'favicon-96x96.png', size: '96 × 96' },
  { src: '/favicon-192x192.png', label: 'favicon-192x192.png', size: '192 × 192' },
  { src: '/favicon-512x512.png', label: 'favicon-512x512.png', size: '512 × 512' },
  { src: '/apple-touch-icon.png', label: 'apple-touch-icon.png', size: '180 × 180' },
];

export const FONTS = [
  { name: 'Montserrat', role: 'Headings', weight: '600', sample: 'Mental health care for every stage' },
  { name: 'Source Sans Pro', role: 'Body text', weight: '400', sample: 'Compassionate psychiatric care across Texas & New Mexico.' },
  { name: 'Rufina', role: 'Display headings', weight: '700', sample: 'Shiloh Oak Behavioral Health' },
];

async function setting<T>(key: string, fallback: T): Promise<T> {
  const [row] = await db()`SELECT value FROM brand_settings WHERE key = ${key}`;
  return row ? (row.value as T) : fallback;
}

export async function saveSetting(key: 'colors' | 'social', value: unknown) {
  await db()`
    INSERT INTO brand_settings (key, value) VALUES (${key}, ${JSON.stringify(value)}::jsonb)
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`;
}

export const getColors = () => setting<BrandColor[]>('colors', DEFAULT_COLORS);
export const getSocial = () => setting<SocialProfile[]>('social', DEFAULT_SOCIAL);

export function storageConfigured() {
  return Boolean(process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY && process.env.AWS_ENDPOINT_URL_S3);
}

let files: Files | null = null;
export function assetFiles() {
  files ??= new Files({ adapter: neonStorage({ bucket: 'assets' }) });
  return files;
}

export async function listAssets(): Promise<Asset[]> {
  const rows = await db()`SELECT * FROM assets ORDER BY created_at DESC LIMIT 500`;
  return rows.map((r) => ({
    ...(r as unknown as Asset),
    id: Number(r.id),
    size_bytes: Number(r.size_bytes),
    created_at: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
  }));
}

export async function getAsset(id: number): Promise<Asset | null> {
  const [row] = await db()`SELECT * FROM assets WHERE id = ${id}`;
  return row ? { ...(row as unknown as Asset), id: Number(row.id), size_bytes: Number(row.size_bytes) } : null;
}
