import { Download } from 'lucide-react';
import { requireAdmin } from '../../../../../lib/admin-auth';
import { FAVICONS, FONTS, LOGO_URL, getColors } from '../../../../../lib/brand';
import { Badge, PageHeader, Panel, SectionTitle } from '../../../_components/ui';
import { CopyButton } from './CopyButton';

export const metadata = { title: 'Assets' };

export default async function AssetsPage() {
  await requireAdmin();
  const colors = await getColors();

  return (
    <>
      <PageHeader title="Assets" description="Shiloh Oak's brand kit: logo, favicons, colors, and fonts." />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Panel className="p-5 sm:p-6">
          <h2 className="mb-4 font-semibold">Logo</h2>
          <div className="flex min-h-[150px] items-center justify-center rounded-md border border-dashed border-[var(--line)] bg-[repeating-conic-gradient(#f4f4f5_0%_25%,#fff_0%_50%)] bg-[length:16px_16px] p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_URL} alt="Shiloh Oak logo" className="max-h-24 w-auto max-w-full" />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="text-[var(--ink-2)]">PNG on Cloudinary, 1187 × 281, shown at 170px wide in the header</span>
            <span className="flex gap-2">
              <CopyButton value={LOGO_URL} label="Copy URL" />
              <a href={LOGO_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-xs text-[var(--ink-2)] hover:bg-zinc-100">
                <Download size={13} aria-hidden /> Open
              </a>
            </span>
          </div>
        </Panel>

        <Panel className="p-5 sm:p-6">
          <h2 className="mb-4 font-semibold">Favicons</h2>
          <ul className="grid grid-cols-3 gap-3">
            {FAVICONS.map((f) => (
              <li key={f.src} className="flex flex-col items-center gap-2 rounded-md border border-[var(--line)] p-3 text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.src} alt="" width={40} height={40} className="h-10 w-10 object-contain" />
                <a href={f.src} download className="w-full truncate text-xs font-medium hover:underline" title={`Download ${f.label}`}>
                  {f.label}
                </a>
                <span className="text-[11px] text-[var(--ink-3)]">{f.size}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <SectionTitle>Brand colors</SectionTitle>
      <Panel className="p-5 sm:p-6">
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {colors.map((c) => (
            <li key={c.hex + c.name} className="flex items-center gap-4 rounded-md border border-[var(--line)] p-3">
              <span className="h-16 w-16 shrink-0 rounded-md border border-black/10" style={{ background: c.hex }} aria-hidden />
              <div className="min-w-0 flex-1">
                <div className="font-medium">{c.name}</div>
                <div className="flex items-center gap-1">
                  <code className="tabular text-xs text-[var(--ink-2)]">{c.hex}</code>
                  <CopyButton value={c.hex} label="Copy" />
                </div>
                {c.usage && <div className="truncate text-xs text-[var(--ink-3)]">{c.usage}</div>}
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      {/* The site's own self-hosted font faces, so the samples render in the real fonts. */}
      <link rel="stylesheet" href="/fonts/fonts.css" />
      <SectionTitle>Typography</SectionTitle>
      <div className="grid gap-4 md:grid-cols-3">
        {FONTS.map((f) => (
          <Panel key={f.name} className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold">{f.name}</h3>
              <Badge>
                {f.role} · {f.weight}
              </Badge>
            </div>
            <p className="mt-3 text-xl" style={{ fontFamily: `'${f.name}', sans-serif`, fontWeight: Number(f.weight) }}>
              {f.sample}
            </p>
            <p className="mt-2 text-xs text-[var(--ink-3)]">Self-hosted on the site under /fonts.</p>
          </Panel>
        ))}
      </div>
    </>
  );
}
