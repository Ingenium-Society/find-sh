import type { ReactNode } from 'react';

export const buttonClass = 'min-h-11 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 dark:focus-visible:outline-blue-400';
export const fieldClass = 'min-h-11 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus-visible:outline-blue-400';

export function LearningPanel({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section data-prompt-skip className="not-prose my-6 space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 sm:p-5">
      <header className="space-y-1">
        <h2 className="text-base font-semibold">{title}</h2>
        <p className="text-zinc-600 dark:text-zinc-400">{description}</p>
      </header>
      {children}
    </section>
  );
}

export function StateTile({ label, value, detail }: { label: string; value: ReactNode; detail: string }) {
  return (
    <div className="min-w-0 space-y-2 rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
      <p className="font-semibold">{label}</p>
      <div className="break-words rounded bg-zinc-100 px-2 py-2 font-mono text-xs dark:bg-zinc-800">{value}</div>
      <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{detail}</p>
    </div>
  );
}
