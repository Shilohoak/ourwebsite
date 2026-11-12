'use client';

import { useActionState, useState } from 'react';
import { Check, ImageOff, Pencil } from 'lucide-react';
import { Editor } from '@/components/ui/editor';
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

// Same rules as lib/post-derive.ts slugify (the server re-applies them and makes the slug unique).
function slugify(v: string) {
  return v
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90)
    .replace(/-+$/, '');
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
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
  // WordPress-style permalink: follows the title until someone edits it.
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [editingSlug, setEditingSlug] = useState(false);
  const set = (key: keyof PostFormValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setV((old) => {
      const next = { ...old, [key]: e.target.value };
      if (key === 'title' && !slugTouched) next.slug = slugify(e.target.value);
      return next;
    });
  const choices = v.image && !images.includes(v.image) ? [v.image, ...images] : images;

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
      <input type="hidden" name="slug" value={v.slug} />
      <input type="hidden" name="content" value={v.content} />
      <input type="hidden" name="image" value={v.image} />
      <input type="hidden" name="image_position" value={v.image_position || 'center'} />

      <div className="min-w-0 space-y-5">
        <Field label="Title">
          <input name="title" value={v.title} onChange={set('title')} required placeholder="Add title" className={`${input} text-lg font-medium`} />
        </Field>

        <div className="text-sm">
          <span className="font-medium">Permalink: </span>
          {isNew && editingSlug ? (
            <span className="inline-flex flex-wrap items-center gap-1">
              <span className="text-[var(--ink-3)]">shilohoak.health/</span>
              <input
                value={v.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setV((old) => ({ ...old, slug: e.target.value.toLowerCase() }));
                }}
                onBlur={() => setV((old) => ({ ...old, slug: slugify(old.slug) || slugify(old.title) }))}
                aria-label="URL slug"
                autoFocus
                className="min-w-0 rounded border border-[var(--line)] px-2 py-1 text-sm outline-none focus:border-[var(--ink)]"
              />
              <span className="text-[var(--ink-3)]">/</span>
              <button
                type="button"
                onClick={() => {
                  setEditingSlug(false);
                  setV((old) => ({ ...old, slug: slugify(old.slug) || slugify(old.title) }));
                }}
                className="inline-flex items-center gap-1 rounded border border-[var(--line)] px-2 py-1 text-xs font-medium hover:bg-zinc-50"
              >
                <Check size={13} aria-hidden /> OK
              </button>
            </span>
          ) : (
            <span className="break-all">
              <span className="text-[var(--ink-3)]">shilohoak.health/</span>
              {v.slug || <span className="text-[var(--ink-3)]">(from the title)</span>}/
              {isNew && (
                <button
                  type="button"
                  onClick={() => setEditingSlug(true)}
                  className="ml-2 inline-flex items-center gap-1 rounded border border-[var(--line)] px-2 py-0.5 text-xs font-medium hover:bg-zinc-50"
                >
                  <Pencil size={12} aria-hidden /> Edit
                </button>
              )}
            </span>
          )}
          <p className="mt-1 text-xs text-[var(--ink-3)]">
            {isNew
              ? 'Generated from the title. If the URL is already used, a number is added (like -2).'
              : 'The URL is fixed once a post exists, so links and search rankings keep working.'}
          </p>
        </div>

        <div>
          <span className="mb-1.5 block text-sm font-medium">Content</span>
          <Editor
            value={v.content}
            onChange={(content) => setV((old) => ({ ...old, content }))}
            format="html"
            className="bg-white"
            editorClassName="min-h-[480px] text-[16px]"
          />
          <p className="mt-1 text-xs text-[var(--ink-3)]">
            Select text for formatting, or type <kbd className="rounded border px-1">/</kbd> for headings, lists, tables and images. The meta description and blog
            excerpt are written from this content when you save.
          </p>
        </div>
      </div>

      <aside className="space-y-5">
        <div className="space-y-4 rounded-md border border-[var(--line)] p-5">
          <h2 className="text-sm font-semibold">Featured image</h2>
          {v.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={v.image} alt="" className="aspect-[3/2] w-full rounded object-cover" style={{ objectPosition: v.image_position || 'center' }} />
          ) : (
            <div className="flex aspect-[3/2] w-full items-center justify-center rounded bg-zinc-100 text-sm text-[var(--ink-3)]">No image</div>
          )}
          <div role="radiogroup" aria-label="Choose the featured image" className="grid grid-cols-4 gap-2">
            {choices.map((src) => (
              <button
                key={src}
                type="button"
                role="radio"
                aria-checked={v.image === src}
                title={src}
                onClick={() => setV((old) => ({ ...old, image: src }))}
                className={`overflow-hidden rounded border-2 ${v.image === src ? 'border-[var(--accent)]' : 'border-transparent hover:border-[var(--line)]'}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="aspect-square w-full object-cover" />
              </button>
            ))}
            <button
              type="button"
              role="radio"
              aria-checked={!v.image}
              title="No image"
              onClick={() => setV((old) => ({ ...old, image: '' }))}
              className={`flex aspect-square items-center justify-center rounded border-2 bg-zinc-50 text-[var(--ink-3)] ${
                !v.image ? 'border-[var(--accent)]' : 'border-transparent hover:border-[var(--line)]'
              }`}
            >
              <ImageOff size={18} aria-label="No image" />
            </button>
          </div>
          {v.image && (
            <Field label="Alt text" hint="Describe the photo for screen readers.">
              <input name="image_alt" value={v.image_alt} onChange={set('image_alt')} className={input} />
            </Field>
          )}
        </div>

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
          <Field label="Read time">
            <input name="read_time" value={v.read_time} onChange={set('read_time')} placeholder="5 min read" className={input} />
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
      </aside>
    </form>
  );
}
