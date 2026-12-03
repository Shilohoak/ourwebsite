import { requireAdmin } from '../../../../../lib/admin-auth';
import { SUBMISSION_LIMIT, listSubmissions } from '../../../../../lib/form-submissions';
import { FilterTable } from '../../../_components/FilterTable';
import { Badge, PageHeader, td } from '../../../_components/ui';

export const metadata = { title: 'Form submissions' };

// The practice is in Texas, so times are shown in Central time.
const when = (iso: string) =>
  new Date(iso).toLocaleString('en-US', { timeZone: 'America/Chicago', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });

const FORMS = {
  contact: { label: 'Contact us', tone: 'blue' },
  consultation: { label: 'Free consultation', tone: 'green' },
  '': { label: 'Website', tone: 'neutral' },
} as const;

export default async function SubmissionsPage() {
  await requireAdmin();
  const submissions = await listSubmissions();

  return (
    <>
      <PageHeader title="Form submissions" description="Messages sent through the website's consultation and contact forms, newest first. Times are Central." />
      <FilterTable
        placeholder="Search submissions…"
        empty="No submissions yet. New messages from the website will appear here."
        head={['Received', 'Form', 'From', 'Message', 'Email to practice']}
        rows={submissions.map((s) => ({
          key: String(s.id),
          text: `${FORMS[s.form].label} ${s.name} ${s.email} ${s.subject} ${s.message}`,
          cells: (
            <>
              <td className={`${td} whitespace-nowrap text-sm text-[var(--ink-2)]`}>{when(s.created_at)}</td>
              <td className={`${td} whitespace-nowrap`}>
                <Badge tone={FORMS[s.form].tone}>{FORMS[s.form].label}</Badge>
              </td>
              <td className={td}>
                <div className="font-medium">{s.name}</div>
                <a href={`mailto:${s.email}`} className="text-sm text-[var(--ink-2)] underline">
                  {s.email}
                </a>
              </td>
              <td className={`${td} min-w-[260px] max-w-[460px]`}>
                <details>
                  <summary className="cursor-pointer font-medium">{s.subject}</summary>
                  <p className="mt-2 whitespace-pre-wrap break-words text-sm text-[var(--ink-2)]">{s.message}</p>
                </details>
              </td>
              <td className={td}>{s.emailed ? <Badge tone="green">Sent</Badge> : <Badge tone="amber">Not sent</Badge>}</td>
            </>
          ),
        }))}
      />
      {submissions.length === SUBMISSION_LIMIT && <p className="mt-3 text-sm text-[var(--ink-2)]">Showing the latest {SUBMISSION_LIMIT} messages.</p>}
    </>
  );
}
