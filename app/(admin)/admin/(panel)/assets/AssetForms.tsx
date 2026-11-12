'use client';

import { useActionState, useState } from 'react';
import { Check, Copy, Plus, Trash2, Upload } from 'lucide-react';
import { saveSocial, uploadAsset, type FormState } from './actions';
import type { SocialProfile } from '../../../../../lib/brand';

const input =
  'w-full rounded-md border border-[var(--line)] bg-white px-3 py-2 text-[15px] outline-none focus:border-[var(--ink)] focus:ring-1 focus:ring-[var(--ink)]';
const primary = 'inline-flex items-center gap-2 rounded-md bg-[var(--ink)] px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-60';
const ghost = 'inline-flex items-center gap-1.5 rounded-md border border-[var(--line)] px-3 py-2 text-sm font-medium hover:bg-zinc-50';

function Status({ state }: { state: FormState }) {
  if (state.error)
    return (
      <p role="alert" className="text-sm text-[var(--danger)]">
        {state.error}
      </p>
    );
  if (state.ok)
    return (
      <p role="status" className="text-sm text-[var(--accent)]">
        {state.ok}
      </p>
    );
  return null;
}

export function CopyButton({ value, label }: { value: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(value).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1200);
        });
      }}
      title={`Copy ${label ?? value}`}
      className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-xs text-[var(--ink-2)] hover:bg-zinc-100"
    >
      {done ? <Check size={13} aria-hidden /> : <Copy size={13} aria-hidden />}
      <span className="tabular">{done ? 'Copied' : (label ?? value)}</span>
    </button>
  );
}

export function UploadForm() {
  const [state, action, pending] = useActionState(uploadAsset, { error: '' });
  return (
    <form action={action} className="flex flex-wrap items-end gap-3">
      <label className="min-w-[220px] flex-1">
        <span className="mb-1.5 block text-sm font-medium">File</span>
        <input
          type="file"
          name="file"
          required
          accept=".png,.jpg,.jpeg,.webp,.avif,.gif,.svg,.ico,.pdf"
          className="block w-full text-sm file:mr-3 file:rounded-md file:border file:border-[var(--line)] file:bg-white file:px-3 file:py-2 file:text-sm file:font-medium hover:file:bg-zinc-50"
        />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-medium">Type</span>
        <select name="kind" defaultValue="logo" className={input}>
          <option value="logo">Logo</option>
          <option value="favicon">Favicon / icon</option>
          <option value="image">Image</option>
          <option value="document">Document</option>
          <option value="other">Other</option>
        </select>
      </label>
      <button disabled={pending} className={primary}>
        <Upload size={16} aria-hidden /> {pending ? 'Uploading…' : 'Upload'}
      </button>
      <div className="basis-full">
        <Status state={state} />
        <p className="text-xs text-[var(--ink-3)]">PNG, JPG, WebP, AVIF, GIF, SVG, ICO or PDF, up to 3.9 MB. Stored privately in Neon Object Storage.</p>
      </div>
    </form>
  );
}


export function SocialForm({ initial, networks }: { initial: SocialProfile[]; networks: string[] }) {
  const [state, action, pending] = useActionState(saveSocial, { error: '' });
  const [rows, setRows] = useState(initial.map((p, i) => ({ ...p, id: i })));

  return (
    <form action={action} className="space-y-3">
      <div className="space-y-2">
        {rows.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
            <select name="network" defaultValue={p.network} aria-label="Network" className={`${input} sm:w-48`}>
              {networks.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
            <input name="url" defaultValue={p.url} placeholder="https://" aria-label="Profile link" className={`${input} min-w-0 flex-1`} />
            <button type="button" onClick={() => setRows((r) => r.filter((x) => x.id !== p.id))} title="Remove" className="rounded p-2 text-[var(--ink-3)] hover:bg-red-50 hover:text-[var(--danger)]">
              <Trash2 size={16} aria-label="Remove profile" />
            </button>
          </div>
        ))}
        {!rows.length && <p className="text-sm text-[var(--ink-3)]">No social profiles yet.</p>}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setRows((r) => [...r, { id: Date.now(), network: 'LinkedIn', url: '' }])} className={ghost}>
          <Plus size={15} aria-hidden /> Add profile
        </button>
        <button disabled={pending} className={primary}>
          {pending ? 'Saving…' : 'Save profiles'}
        </button>
        <Status state={state} />
      </div>
    </form>
  );
}
