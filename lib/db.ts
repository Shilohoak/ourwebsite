import { neon, type NeonQueryFunction } from '@neondatabase/serverless';

let client: NeonQueryFunction<false, false> | null = null;

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

// Neon's HTTP driver: one fetch per query, no pool to manage in serverless functions.
// no-store keeps Next's data cache out of the way; page caching is handled by revalidatePath.
export function db() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('DATABASE_URL is not set');
    client = neon(url, { fetchOptions: { cache: 'no-store' } });
  }
  return client;
}
