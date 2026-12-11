'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';

interface CommandTabsProps {
  /** Label shown above the tabs, e.g. "Activate the environment" */
  label?: string;
  mac?: string;
  linux?: string;
  windows?: string;
  /** Shown when a platform has no equivalent command */
  windowsNote?: string;
}

type Platform = 'mac' | 'linux' | 'windows';

// The user agent is effectively constant for the lifetime of a page. There
// are no change events to subscribe to. React reads the browser snapshot
// after hydration, while SSR and the first hydration render both use null.
function subscribeToPlatform() {
  return () => undefined;
}

function getBrowserPlatform(): Platform {
  const ua = navigator.userAgent;
  return /Windows/i.test(ua) ? 'windows' : /Mac OS X|Macintosh/i.test(ua) ? 'mac' : 'linux';
}

function getServerPlatform(): null {
  return null;
}

const PLATFORM_LABEL: Record<Platform, string> = {
  mac: 'macOS',
  linux: 'Linux',
  windows: 'Windows',
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(
          () => setCopied(true),
          () => setCopied(false)
        );
      }}
      className="absolute right-2 top-2 rounded border border-zinc-300/60 bg-white/80 px-2 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-white dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:bg-zinc-900"
      aria-label="Copy command"
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export default function CommandTabs({
  label,
  mac,
  linux,
  windows,
  windowsNote,
}: CommandTabsProps) {
  const available = (['mac', 'linux', 'windows'] as const).filter(
    (p) => p === 'windows' ? Boolean(windows || windowsNote) : Boolean({ mac, linux }[p])
  );

  const detected = useSyncExternalStore(subscribeToPlatform, getBrowserPlatform, getServerPlatform);
  const [selected, setSelected] = useState<Platform | null>(null);

  // Derive the active tab from the explicit choice, browser platform, or
  // deterministic fallback; never mirror the detected value into state.
  const active =
    selected !== null && available.includes(selected) ? selected :
    detected !== null && available.includes(detected) ? detected :
    available[0] ?? 'mac';

  const commands: Record<Platform, string | undefined> = { mac, linux, windows };
  const current = commands[active];

  return (
    <div className="not-prose my-6">
      {label && (
        <div className="mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</div>
      )}

      {available.length > 1 && (
        <div className="mb-0 flex gap-1 border-b border-zinc-200 dark:border-zinc-800">
          {available.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setSelected(p)}
              aria-pressed={active === p}
              className={`-mb-px rounded-t border-b-2 px-3 py-1.5 text-xs font-medium transition-colors ${
                active === p
                  ? 'border-blue-500 text-blue-700 dark:text-blue-300'
                  : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              {PLATFORM_LABEL[p]}
            </button>
          ))}
        </div>
      )}

      {current ? (
        <div className="relative">
          <pre className="overflow-x-auto rounded-b-lg rounded-tr-lg border border-zinc-200 bg-zinc-50 p-4 pr-16 text-sm leading-relaxed dark:border-zinc-800 dark:bg-zinc-900">
            <code className="font-mono text-zinc-800 dark:text-zinc-200">{current}</code>
          </pre>
          <CopyButton text={current} />
        </div>
      ) : (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          {windowsNote ?? 'No equivalent command on this platform.'}
        </div>
      )}
    </div>
  );
}
