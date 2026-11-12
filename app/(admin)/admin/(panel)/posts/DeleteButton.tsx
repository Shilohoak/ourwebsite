'use client';

import { Trash2 } from 'lucide-react';
import { deletePost } from './actions';

export function DeleteButton({ slug, title, compact }: { slug: string; title: string; compact?: boolean }) {
  return (
    <form
      action={deletePost}
      onSubmit={(e) => {
        if (!confirm(`Delete “${title}”?\n\nThe page /${slug}/ will stop working and the post is removed from the blog. This cannot be undone.`)) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="slug" value={slug} />
      {compact ? (
        <button title="Delete post" className="rounded p-2 text-[var(--ink-2)] hover:bg-red-50 hover:text-[var(--danger)]">
          <Trash2 size={16} aria-label={`Delete ${title}`} />
        </button>
      ) : (
        <button className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-[var(--danger)] hover:bg-red-50">
          <Trash2 size={16} aria-hidden /> Delete post
        </button>
      )}
    </form>
  );
}
