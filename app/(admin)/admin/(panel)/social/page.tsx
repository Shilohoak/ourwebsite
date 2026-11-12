import Link from 'next/link';
import { ArrowUpRight, BarChart3, CalendarClock, Inbox, PenSquare } from 'lucide-react';
import { requireAdmin } from '../../../../../lib/admin-auth';
import { getSocial } from '../../../../../lib/brand';
import { Badge, PageHeader, Panel, SectionTitle } from '../../../_components/ui';

export const metadata = { title: 'Social media' };

const PLANNED = [
  { icon: PenSquare, title: 'Compose posts', text: 'Write once and adapt it for each network, with the brand kit and blog posts at hand.' },
  { icon: CalendarClock, title: 'Schedule & publish', text: 'Plan a content calendar and publish to connected accounts at the right time.' },
  { icon: BarChart3, title: 'Performance', text: 'Reach, engagement and clicks back to the site, next to the Search Console data.' },
  { icon: Inbox, title: 'Unified inbox', text: 'Comments and messages from every network in one place.' },
];

export default async function SocialPage() {
  await requireAdmin();
  const profiles = await getSocial();

  return (
    <>
      <PageHeader title="Social media" description={<span className="inline-flex items-center gap-2">Social media management <Badge tone="amber">Coming soon</Badge></span>} />

      <Panel className="p-6 sm:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="amber">Coming soon</Badge>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight">Manage Shiloh Oak&apos;s social channels from here</h2>
          <p className="mt-2 text-[var(--ink-2)]">
            Posting, scheduling and reporting are being built. Until then, keep the profile links up to date on the Assets page.
          </p>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {PLANNED.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3 rounded-md border border-[var(--line)] p-4 opacity-80">
              <Icon size={20} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden />
              <div>
                <div className="font-medium">{title}</div>
                <p className="text-sm text-[var(--ink-2)]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      <SectionTitle aside={<Link href="/admin/assets/" className="text-sm font-medium underline">Edit profiles</Link>}>Profiles</SectionTitle>
      <Panel>
        <ul>
          {profiles.map((p) => (
            <li key={p.url} className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-6 py-4 last:border-0">
              <div className="min-w-0">
                <div className="font-medium">{p.network}</div>
                <div className="truncate text-sm text-[var(--ink-3)]">{p.url}</div>
              </div>
              <a href={p.url} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--line)] px-3 py-1.5 text-sm font-medium hover:bg-zinc-50">
                Open <ArrowUpRight size={14} aria-hidden />
              </a>
            </li>
          ))}
          {!profiles.length && <li className="px-6 py-8 text-center text-sm text-[var(--ink-3)]">No profiles yet.</li>}
        </ul>
      </Panel>
    </>
  );
}
