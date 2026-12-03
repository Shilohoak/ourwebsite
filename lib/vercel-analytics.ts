import 'server-only';

// Visitor and page view totals from Vercel Web Analytics (REST API).
// Needs VERCEL_ACCESS_TOKEN; the project and team default to this site's.
const PROJECT_ID = process.env.VERCEL_PROJECT_ID || 'prj_7zOTJsbkz7S0JCVJ40ma9kPB40qH';
const TEAM_ID = process.env.VERCEL_TEAM_ID || 'team_e63eV0t5MdpbHuRMCTElMSoE';

export type VercelTotals = { visitors: number; pageviews: number };

// totals is null when the numbers can't be shown, with `problem` saying why.
export async function vercelTotals(days: number): Promise<{ totals: VercelTotals | null; problem?: string }> {
  const token = process.env.VERCEL_ACCESS_TOKEN;
  if (!token) return { totals: null, problem: 'Add VERCEL_ACCESS_TOKEN to see Vercel Analytics numbers.' };

  // Whole hours, so the cached response is reused instead of every visit making a new URL.
  const until = new Date();
  until.setUTCMinutes(0, 0, 0);
  const since = new Date(until.getTime() - days * 86_400_000);
  const params = new URLSearchParams({
    projectId: PROJECT_ID,
    teamId: TEAM_ID,
    since: since.toISOString(),
    until: until.toISOString(),
  });

  try {
    const res = await fetch(`https://api.vercel.com/v1/query/web-analytics/visits/count?${params}`, {
      headers: { authorization: `Bearer ${token}` },
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`${res.status}: ${await res.text()}`);
    const { data } = (await res.json()) as { data: VercelTotals };
    return { totals: { visitors: Number(data.visitors ?? 0), pageviews: Number(data.pageviews ?? 0) } };
  } catch (error) {
    console.error('Vercel Analytics request failed:', error);
    return {
      totals: null,
      problem: 'Vercel Analytics did not answer. Check that it is enabled for the project and the token is valid.',
    };
  }
}
