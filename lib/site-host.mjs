// The domain Google should index. Every other address, such as *.vercel.app, is a preview.
export const PRIMARY_HOST = 'www.shilohoak.health';

export function isPrimaryHost(host) {
  return host === PRIMARY_HOST;
}
