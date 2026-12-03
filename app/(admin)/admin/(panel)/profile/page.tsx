import { requireAdmin } from '../../../../../lib/admin-auth';
import { db } from '../../../../../lib/db';
import { PageHeader, Panel } from '../../../_components/ui';

export const metadata = { title: 'Profile' };

const when = (value: unknown) =>
  value
    ? new Date(value as string).toLocaleString('en-US', { timeZone: 'America/Chicago', dateStyle: 'medium', timeStyle: 'short' })
    : 'Never';

export default async function ProfilePage() {
  const admin = await requireAdmin();
  const [user] = await db()`SELECT name, email, created_at, last_login_at FROM admin_users WHERE id = ${admin.id}`;
  const rows = [
    ['Name', String(user.name || 'Not set')],
    ['Email', String(user.email)],
    ['Last sign-in', when(user.last_login_at)],
    ['Account created', when(user.created_at)],
  ];

  return (
    <>
      <PageHeader title="Profile" description="The account you are signed in with. Times are Central time." />
      <Panel className="max-w-xl">
        <dl>
          {rows.map(([label, value]) => (
            <div key={label} className="flex flex-wrap justify-between gap-2 border-b border-[var(--line)] px-6 py-4 text-[15px] last:border-0">
              <dt className="font-medium text-[var(--ink-2)]">{label}</dt>
              <dd className="min-w-0 break-all">{value}</dd>
            </div>
          ))}
        </dl>
      </Panel>
    </>
  );
}
