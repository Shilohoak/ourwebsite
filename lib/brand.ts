import 'server-only';
import { db } from './db';

// Brand kit for /admin/assets/. Saved colors and social profiles are read from Postgres (brand_settings).

export type BrandColor = { name: string; hex: string; usage: string };
export type SocialProfile = { network: string; url: string };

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

export const getColors = () => setting<BrandColor[]>('colors', DEFAULT_COLORS);
export const getSocial = () => setting<SocialProfile[]>('social', DEFAULT_SOCIAL);
