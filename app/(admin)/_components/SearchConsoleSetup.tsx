import { Notice } from './ui';

export function SearchConsoleSetup({ error }: { error?: string }) {
  if (error) {
    return (
      <Notice title="Search Console returned an error">
        <p className="break-words font-mono text-xs">{error}</p>
      </Notice>
    );
  }
  return (
    <Notice title="Connect Google Search Console">
      <p>Search data comes from the Search Console API using a Google service account. One-time setup:</p>
      <ol className="list-decimal space-y-1 pl-5">
        <li>
          In Google Cloud Console, create (or pick) a project and enable the <b>Google Search Console API</b>.
        </li>
        <li>
          Create a <b>service account</b>, then add a <b>JSON key</b> to it.
        </li>
        <li>
          In Search Console → <b>Settings → Users and permissions</b>, add the service account&apos;s email as a user with
          <b> Restricted</b> access on the shilohoak.health property.
        </li>
        <li>
          Set <code>GSC_CLIENT_EMAIL</code> and <code>GSC_PRIVATE_KEY</code> (from the JSON key) and, if the property is not a
          domain property, <code>GSC_SITE_URL</code> in Vercel and <code>.env.local</code>.
        </li>
      </ol>
    </Notice>
  );
}
