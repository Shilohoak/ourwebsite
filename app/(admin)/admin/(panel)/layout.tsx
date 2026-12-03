import { requireAdmin } from '../../../../lib/admin-auth';
import { Shell } from '../../_components/Shell';

// Every admin page renders per request behind the session check.
export const dynamic = 'force-dynamic';

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return <Shell email={admin.email}>{children}</Shell>;
}
