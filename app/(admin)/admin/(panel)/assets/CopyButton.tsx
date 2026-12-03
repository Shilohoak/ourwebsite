'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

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
