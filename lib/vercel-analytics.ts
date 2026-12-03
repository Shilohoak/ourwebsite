import 'server-only';

// Page view numbers from Vercel Web Analytics (REST API).
// Needs VERCEL_ACCESS_TOKEN; the project and team default to this site's.
const PROJECT_ID = process.env.VERCEL_PROJECT_ID || 'prj_7zOTJsbkz7S0JCVJ40ma9kPB40qH';
const TEAM_ID = process.env.VERCEL_TEAM_ID || 'team_e63eV0t5MdpbHuRMCTElMSoE';

export type VercelReport = {
  /** Page views per day for the last 31 days, oldest first. */
  daily: { date: string; value: number }[];
  /** Page views since the 1st of this month. */
  monthViews: number;
  /** Of those, views of the given blog post paths. */
  monthPostViews: number;
};

type Row = { timestamp?: string; requestPath?: string; pageviews?: number };

// Whole dates, which include all of the last day. A time of "now" as the end leaves today out.
const day = (daysAgo: number) => new Date(Date.now() - daysAgo * 86_400_000).toISOString().slice(0, 10);

async function aggregate(token: string, by: 'day' | 'requestPath', since: string) {
  const params = new URLSearchParams({ projectId: PROJECT_ID, teamId: TEAM_ID, since, until: day(0), by, limit: '100' });
  const res = await fetch(`https://api.vercel.com/v1/query/web-analytics/visits/aggregate?${params}`, {
    headers: { authorization: `Bearer ${token}` },
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`${res.status}: ${await res.text()}`);
  return ((await res.json()) as { data: Row[] }).data;
}

// report is null when the numbers can't be shown, with `problem` saying why.
export async function vercelReport(postPaths: string[]): Promise<{ report: VercelReport | null; problem?: string }> {
  const token = process.env.VERCEL_ACCESS_TOKEN;
  if (!token) return { report: null, problem: 'Add VERCEL_ACCESS_TOKEN to see Vercel Analytics numbers.' };

  const monthStart = day(0).slice(0, 8) + '01';
  try {
    const [byDay, byPath] = await Promise.all([aggregate(token, 'day', day(30)), aggregate(token, 'requestPath', monthStart)]);
    const daily = byDay.map((row) => ({ date: String(row.timestamp).slice(0, 10), value: Number(row.pageviews ?? 0) }));
    const trim = (path: string) => path.split('/').filter(Boolean).join('/');
    const posts = new Set(postPaths.map(trim));
    return {
      report: {
        daily,
        monthViews: daily.filter((d) => d.date >= monthStart).reduce((sum, d) => sum + d.value, 0),
        monthPostViews: byPath.filter((row) => posts.has(trim(row.requestPath ?? ''))).reduce((sum, row) => sum + Number(row.pageviews ?? 0), 0),
      },
    };
  } catch (error) {
    console.error('Vercel Analytics request failed:', error);
    return {
      report: null,
      problem: 'Vercel Analytics did not answer. Check that it is enabled for the project and the token is valid.',
    };
  }
}
