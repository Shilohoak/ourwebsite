'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';

// A search box over server-rendered rows. Each row carries the text it is matched on.
export function FilterTable({
  placeholder,
  rows,
  head,
  empty,
}: {
  placeholder: string;
  rows: { key: string; text: string; cells: React.ReactNode }[];
  head: React.ReactNode[];
  empty?: string;
}) {
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return needle ? rows.filter((r) => r.text.toLowerCase().includes(needle)) : rows;
  }, [q, rows]);

  return (
    <>
      <label className="relative mb-2 block">
        <span className="sr-only">{placeholder}</span>
        <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ink-3)]" aria-hidden />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-md border border-[var(--line)] bg-white py-2.5 pl-11 pr-3 text-[15px] outline-none placeholder:text-[var(--ink-3)] focus:border-[var(--ink)] focus:ring-1 focus:ring-[var(--ink)]"
        />
      </label>
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
          <thead>
            <tr className="border-b border-[var(--line)]">
              {head.map((h, i) => (
                <th key={i} scope="col" className="whitespace-nowrap px-4 py-4 font-semibold first:pl-6">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.length ? (
              shown.map((r) => (
                <tr key={r.key} className="hover:bg-zinc-50">
                  {r.cells}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={head.length} className="px-6 py-10 text-center text-sm text-[var(--ink-3)]">
                  {q ? `Nothing matches “${q}”.` : (empty ?? 'Nothing here yet.')}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
