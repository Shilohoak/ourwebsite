import 'server-only';
import { db } from './db';

// Messages sent through the website's forms, kept in Postgres for /admin/submissions/.

export type Submission = {
  id: number;
  /** Which website form it came from; '' if the page did not say. */
  form: 'contact' | 'consultation' | '';
  name: string;
  email: string;
  subject: string;
  message: string;
  emailed: boolean;
  created_at: string;
};

// Stores a message before it is emailed, so it is not lost if sending fails.
// Returns the function that marks it as emailed.
export async function saveSubmission(entry: Pick<Submission, 'form' | 'name' | 'email' | 'subject' | 'message'>) {
  const [row] = await db()`
    INSERT INTO form_submissions (form, name, email, subject, message)
    VALUES (${entry.form}, ${entry.name}, ${entry.email}, ${entry.subject}, ${entry.message})
    RETURNING id`;
  return async () => {
    await db()`UPDATE form_submissions SET emailed = true WHERE id = ${row.id}`;
  };
}

export const SUBMISSION_LIMIT = 500;

export async function listSubmissions(): Promise<Submission[]> {
  const rows = await db()`SELECT * FROM form_submissions ORDER BY created_at DESC LIMIT ${SUBMISSION_LIMIT}`;
  return rows.map((r) => ({
    ...(r as unknown as Submission),
    id: Number(r.id),
    created_at: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
  }));
}
