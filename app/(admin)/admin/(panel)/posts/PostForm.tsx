'use client';

import { useActionState, useState } from 'react';
import { savePost, type SaveState } from './actions';

export type PostFormValues = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  image: string;
  image_alt: string;
  image_position: string;
  read_time: string;
  content: string;
  status: string;
  published_at: string;
};

const input =
  'w-full rounded-md border border-[var(--line)] bg-white px-3 py-2 text-[15px] outline-none focus:border-[var(--ink)] focus:ring-1 focus:ring-[var(--ink)]';

function slugify(v: string) {
  return v
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

function Field({ label, hint, count, max, children }: { label: string; hint?: string; count?: number; max?: number; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between gap-2 text-sm font-medium">
        {label}
        {max !== undefined && (
          <span className={`tabular text-xs font-normal ${count! > max ? 'text-amber-700' : 'text-[var(--ink-3)]'}`}>
            {count}/{max}
          </span>
        )}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-[var(--ink-3)]">{hint}</span>}
    </label>
  );
}

// datetime-local wants local "YYYY-MM-DDTHH:mm".
function toLocalInput(iso: string) {
  const d = iso ? new Date(iso) : new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

export function PostForm({ initial, isNew, images }: { initial: PostFormValues; isNew: boolean; images: string[] }) {
  const [state, action, pending] = useActionState<SaveState, FormData>(savePost, { error: '' });
  const [v, setV] = useState({ ...initial, published_at: toLocalInput(initial.published_at) });
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [tab, setTab] = useState<'write' | 'preview'>('write');
  const set = (key: keyof PostFormValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setV((old) => {
      const next = { ...old, [key]: e.target.value };
      if (key === 'title' && !slugTouched) next.slug = slugify(e.target.value);
      return next;
    });

  return (
    <form
      action={(form) => {
        // Send the publish time as an absolute instant, not the browser-local wall time.
        if (v.published_at) form.set('published_at', new Date(v.published_at).toISOString());
        return action(form);
      }}
      className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]"
    >
      {!isNew && <input type="hidden" name="original_slug" value={initial.slug} />}

      <div className="min-w-0 space-y-5">
        <Field label="Title">
          <input name="title" value={v.title} onChange={set('title')} required className={`${input} text-lg font-medium`} />
        </Field>

        <Field label="URL" hint={isNew ? 'Lowercase words separated by hyphens. It cannot be changed after the post is created.' : 'The URL is fixed once a post exists, so links and search rankings keep working.'}>
          <div className="flex items-center rounded-md border border-[var(--line)] bg-zinc-50 text-[15px] focus-within:border-[var(--ink)] focus-within:ring-1 focus-within:ring-[var(--ink)]">
            <span className="pl-3 text-[var(--ink-3)]">shilohoak.health/</span>
            <input
              name="slug"
              value={v.slug}
              onChange={(e) => {
                setSlugTouched(true);
                setV((old) => ({ ...old, slug: e.target.value.toLowerCase() }));
              }}
              readOnly={!isNew}
              required
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              className="min-w-0 flex-1 bg-transparent px-1 py-2 outline-none read-only:text-[var(--ink-2)]"
            />
            <span className="pr-3 text-[var(--ink-3)]">/</span>
          </div>
        </Field>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium">Content (HTML)</span>
            <div role="tablist" className="inline-flex rounded-md border border-[var(--line)] p-0.5 text-sm">
              {(['write', 'preview'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={`rounded px-3 py-1 capitalize ${tab === t ? 'bg-[var(--ink)] text-white' : 'text-[var(--ink-2)] hover:bg-zinc-100'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <textarea
            name="content"
            value={v.content}
            onChange={set('content')}
            spellCheck
            className={`${input} min-h-[520px] font-mono text-[13px] leading-relaxed ${tab === 'write' ? '' : 'hidden'}`}
          />
          {tab === 'preview' && (
            <div className="post-preview min-h-[520px] rounded-md border border-[var(--line)] px-6 py-5 text-[16px]">
              <h1 className="mb-4 text-2xl font-semibold">{v.title || 'Untitled'}</h1>
              {/* Admin-authored content, shown to signed-in admins only. */}
              <div dangerouslySetInnerHTML={{ __html: v.content }} />
            </div>
          )}
          <p className="mt-1 text-xs text-[var(--ink-3)]">
            Use &lt;p&gt;, &lt;h3&gt;, &lt;ul&gt;/&lt;li&gt;, &lt;strong&gt; and &lt;a href=&quot;/free-consultation/&quot;&gt;. The site&apos;s post styles apply on the live page.
          </p>
        </div>
      </div>

      <aside className="space-y-5">
        <div className="space-y-4 rounded-md border border-[var(--line)] p-5">
          <Field label="Status">
            <select name="status" value={v.status} onChange={set('status')} className={input}>
              <option value="published">Published</option>
              <option value="draft">Draft (hidden from the site)</option>
            </select>
          </Field>
          <Field label="Publish date" hint="Posts are listed newest first.">
            <input type="datetime-local" name="published_at" value={v.published_at} onChange={set('published_at')} className={input} />
          </Field>
          {state.error && (
            <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-[var(--danger)]">
              {state.error}
            </p>
          )}
          <button disabled={pending} className="w-full rounded-md bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-60">
            {pending ? 'Saving…' : isNew ? 'Create post' : 'Save changes'}
          </button>
        </div>

        <div className="space-y-4 rounded-md border border-[var(--line)] p-5">
          <h2 className="text-sm font-semibold">Search &amp; sharing</h2>
          <Field label="Meta description" count={v.description.length} max={160} hint="Shown in Google results and link previews.">
            <textarea name="description" value={v.description} onChange={set('description')} rows={4} className={input} />
          </Field>
          <Field label="Excerpt" count={v.excerpt.length} max={220} hint="Shown on the blog listing cards.">
            <textarea name="excerpt" value={v.excerpt} onChange={set('excerpt')} rows={3} className={input} />
          </Field>
          <Field label="Read time">
            <input name="read_time" value={v.read_time} onChange={set('read_time')} placeholder="5 min read" className={input} />
          </Field>
        </div>

        <div className="space-y-4 rounded-md border border-[var(--line)] p-5">
          <h2 className="text-sm font-semibold">Featured image</h2>
          {v.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={v.image} alt="" className="aspect-[3/2] w-full rounded object-cover" style={{ objectPosition: v.image_position }} />
          )}
          <Field label="Image" hint="A file in public/ (e.g. /blog/adhd.webp) or a Cloudinary https:// URL.">
            <input name="image" list="post-images" value={v.image} onChange={set('image')} className={input} />
            <datalist id="post-images">
              {images.map((src) => (
                <option key={src} value={src} />
              ))}
            </datalist>
          </Field>
          <Field label="Alt text" hint="Describe the photo for screen readers.">
            <input name="image_alt" value={v.image_alt} onChange={set('image_alt')} className={input} />
          </Field>
          <Field label="Crop focus">
            <select name="image_position" value={v.image_position} onChange={set('image_position')} className={input}>
              <option value="center">Center</option>
              <option value="top">Top</option>
              <option value="bottom">Bottom</option>
            </select>
          </Field>
        </div>
      </aside>
    </form>
  );
}
