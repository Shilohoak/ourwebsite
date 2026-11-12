'use server';

import crypto from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '../../../../../lib/admin-auth';
import { assetFiles, saveSetting, SOCIAL_NETWORKS, storageConfigured, type AssetKind, type BrandColor, type SocialProfile } from '../../../../../lib/brand';
import { db } from '../../../../../lib/db';

export type FormState = { error: string; ok?: string };

const MAX_BYTES = 3.9 * 1024 * 1024; // under the 4mb server action limit, with multipart overhead
const KINDS: AssetKind[] = ['logo', 'favicon', 'image', 'document', 'other'];
const TYPES: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  avif: 'image/avif',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
  pdf: 'application/pdf',
};

export async function uploadAsset(_state: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  if (!storageConfigured()) return { error: 'Object storage is not configured (AWS_* variables are missing).' };
  const file = form.get('file');
  if (!(file instanceof File) || file.size === 0) return { error: 'Choose a file to upload.' };
  if (file.size > MAX_BYTES) return { error: 'Files must be under 3.9 MB.' };
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const contentType = TYPES[ext];
  if (!contentType) return { error: `Allowed types: ${Object.keys(TYPES).join(', ')}.` };
  const kind = KINDS.includes(form.get('kind') as AssetKind) ? (form.get('kind') as AssetKind) : 'other';
  const name = file.name.replace(/[^\w.\- ]+/g, '_').slice(0, 120);
  // A fresh key per upload: replacing a file never breaks a link to the old one.
  const key = `${kind}/${crypto.randomUUID()}-${name.replace(/\s+/g, '-')}`;

  await assetFiles().upload(key, new Uint8Array(await file.arrayBuffer()), { contentType });
  await db()`INSERT INTO assets (object_key, name, kind, content_type, size_bytes) VALUES (${key}, ${name}, ${kind}, ${contentType}, ${file.size})`;
  revalidatePath('/admin/assets');
  return { error: '', ok: `Uploaded ${name}.` };
}

export async function deleteAsset(form: FormData) {
  await requireAdmin();
  const id = Number(form.get('id'));
  const [row] = await db()`DELETE FROM assets WHERE id = ${id} RETURNING object_key`;
  if (row) await assetFiles().delete(String(row.object_key));
  revalidatePath('/admin/assets');
}

const HEX = /^#[0-9a-f]{6}$/i;

export async function saveColors(_state: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const names = form.getAll('name').map(String);
  const hexes = form.getAll('hex').map(String);
  const usages = form.getAll('usage').map(String);
  const colors: BrandColor[] = [];
  for (let i = 0; i < names.length; i++) {
    const name = names[i].trim().slice(0, 60);
    const hex = hexes[i].trim().toLowerCase();
    if (!name && !hex) continue;
    if (!name) return { error: `Color ${i + 1} needs a name.` };
    if (!HEX.test(hex)) return { error: `“${name}” needs a hex value like #3e5e49.` };
    colors.push({ name, hex, usage: (usages[i] ?? '').trim().slice(0, 120) });
  }
  await saveSetting('colors', colors.slice(0, 24));
  revalidatePath('/admin/assets');
  return { error: '', ok: 'Colors saved.' };
}

export async function saveSocial(_state: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const networks = form.getAll('network').map(String);
  const urls = form.getAll('url').map(String);
  const profiles: SocialProfile[] = [];
  for (let i = 0; i < networks.length; i++) {
    const url = urls[i].trim();
    if (!url) continue;
    if (!/^https:\/\/[^\s]+$/.test(url)) return { error: `“${url}” must be a full https:// link.` };
    profiles.push({ network: SOCIAL_NETWORKS.includes(networks[i]) ? networks[i] : 'Other', url: url.slice(0, 300) });
  }
  await saveSetting('social', profiles.slice(0, 20));
  revalidatePath('/admin/assets');
  revalidatePath('/admin/social');
  return { error: '', ok: 'Social profiles saved.' };
}
