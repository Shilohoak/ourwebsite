import { isAdmin } from '../../../../../lib/admin-auth';
import { assetFiles, getAsset } from '../../../../../lib/brand';

// Streams an uploaded asset from the private "assets" bucket to a signed-in admin.
// ?download=1 forces a file download; otherwise it is shown inline (previews use <img>).
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return new Response('Not found', { status: 404 });
  const asset = await getAsset(Number((await params).id));
  if (!asset) return new Response('Not found', { status: 404 });

  const file = await assetFiles().download(asset.object_key);
  const download = new URL(request.url).searchParams.has('download');
  const filename = asset.name.replace(/["\\\r\n]/g, '');
  return new Response(file.stream(), {
    headers: {
      'content-type': asset.content_type,
      'content-disposition': `${download ? 'attachment' : 'inline'}; filename="${filename}"`,
      // An uploaded SVG or HTML file opened directly must not run scripts on this origin.
      'content-security-policy': "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox",
      'x-content-type-options': 'nosniff',
      'cache-control': 'private, max-age=300',
    },
  });
}
