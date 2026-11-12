import { requireAdmin } from '../../../../../lib/admin-auth';
import { searchConsoleConfigured, searchReport, siteUrl, type GscRow, type SearchReport } from '../../../../../lib/search-console';
import { BarChart } from '../../../_components/BarChart';
import { SearchConsoleSetup } from '../../../_components/SearchConsoleSetup';
import { Badge, PageHeader, Panel, RangeTabs, SectionTitle, StatRow, Table, fmt, rangeFrom, td, tdNum } from '../../../_components/ui';

export const metadata = { title: 'Search Console' };

const RANGES = [7, 28, 90];

function pagePath(url: string) {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

function RowsTable({ rows, label, link }: { rows: GscRow[]; label: string; link?: boolean }) {
  return (
    <Panel>
      <Table head={[label, 'Clicks', 'Impressions', 'CTR', 'Position']} empty="No search data for this range.">
        {rows.map((r) => (
          <tr key={r.keys[0]} className="hover:bg-zinc-50">
            <td className={`${td} max-w-[420px] truncate`}>
              {link ? (
                <a href={pagePath(r.keys[0])} target="_blank" rel="noopener" className="hover:underline">
                  {pagePath(r.keys[0])}
                </a>
              ) : (
                r.keys[0]
              )}
            </td>
            <td className={tdNum}>{fmt.int(r.clicks)}</td>
            <td className={tdNum}>{fmt.int(r.impressions)}</td>
            <td className={tdNum}>{fmt.pct(r.ctr)}</td>
            <td className={tdNum}>{fmt.pos(r.position)}</td>
          </tr>
        ))}
      </Table>
    </Panel>
  );
}

export default async function SearchConsolePage({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  await requireAdmin();
  const days = rangeFrom((await searchParams).range, RANGES, 28);

  let report: SearchReport | null = null;
  let error = '';
  if (searchConsoleConfigured()) {
    try {
      report = await searchReport(days);
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    }
  }

  return (
    <>
      <PageHeader
        title="Search Console"
        description={
          <>
            Google Search performance for <code className="text-[var(--ink)]">{siteUrl()}</code>
          </>
        }
        actions={<RangeTabs value={days} options={RANGES} base="/admin/search-console/" />}
      />
      {!report ? (
        <SearchConsoleSetup error={error} />
      ) : (
        <>
          <StatRow
            stats={[
              { label: 'Clicks', value: fmt.int(report.totals.clicks), current: report.totals.clicks, previous: report.previous.clicks },
              { label: 'Impressions', value: fmt.int(report.totals.impressions), current: report.totals.impressions, previous: report.previous.impressions },
              { label: 'Average CTR', value: fmt.pct(report.totals.ctr), current: report.totals.ctr, previous: report.previous.ctr },
              {
                label: 'Average position',
                hint: 'Lower is better',
                value: fmt.pos(report.totals.position),
                current: report.totals.position,
                previous: report.previous.position,
                invert: true,
              },
            ]}
            footnote={`${fmt.date(report.range.start)} – ${fmt.date(report.range.end)}, compared with the ${days} days before. Google's data runs 2–3 days behind.`}
          />

          <div className="mt-6 grid gap-4 xl:grid-cols-2">
            <BarChart title="Clicks per day" unit="clicks" data={report.daily.map((d) => ({ date: d.date, value: d.clicks }))} />
            <BarChart
              title="Impressions per day"
              unit="impressions"
              color="var(--series-2)"
              data={report.daily.map((d) => ({ date: d.date, value: d.impressions }))}
            />
          </div>

          <SectionTitle>Top search queries</SectionTitle>
          <RowsTable rows={report.queries} label="Query" />

          <SectionTitle>Top pages</SectionTitle>
          <RowsTable rows={report.pages} label="Page" link />

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <SectionTitle>Devices</SectionTitle>
              <RowsTable rows={report.devices.map((r) => ({ ...r, keys: [r.keys[0].toLowerCase()] }))} label="Device" />
            </div>
            <div>
              <SectionTitle aside={<Badge>ISO country code</Badge>}>Countries</SectionTitle>
              <RowsTable rows={report.countries.map((r) => ({ ...r, keys: [r.keys[0].toUpperCase()] }))} label="Country" />
            </div>
          </div>
        </>
      )}
    </>
  );
}
