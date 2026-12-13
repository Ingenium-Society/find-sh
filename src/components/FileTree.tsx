'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TreeNode } from '@/lib/content';

interface FileTreeProps {
  nodes: TreeNode[];
  onNavigate?: () => void;
}

export default function FileTree({ nodes, onNavigate }: FileTreeProps) {
  const groups = [
    { label: 'Guided curriculum', nodes: nodes.filter(node => (node.frontmatter?.order ?? 100) < 20) },
    { label: 'Electives', nodes: nodes.filter(node => (node.frontmatter?.order ?? 100) >= 20 && (node.frontmatter?.order ?? 100) < 100) },
    { label: 'Reference library', nodes: nodes.filter(node => (node.frontmatter?.order ?? 100) >= 100) },
  ];
  return (
    <nav aria-label="Tutorial navigation" className="space-y-5">
      <Link href="/tutorials" prefetch={false} onClick={onNavigate} className="block rounded px-2 py-2 text-sm font-medium text-blue-700 hover:bg-zinc-100 dark:text-blue-300 dark:hover:bg-zinc-800">
        Curriculum overview
      </Link>
      {groups.filter(group => group.nodes.length > 0).map(group => (
        <section key={group.label}>
          <h2 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{group.label}</h2>
          <ul className="space-y-1 text-sm font-medium">
            {group.nodes.map(node => <FileTreeNode key={node.slug} node={node} onNavigate={onNavigate} />)}
          </ul>
        </section>
      ))}
    </nav>
  );
}

function FolderIcon({ isOpen }: { isOpen: boolean }) {
  if (isOpen) {
    return (
      <svg className="w-4 h-4 text-amber-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4 text-amber-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg className="w-4 h-4 text-zinc-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}

function FileTreeNode({ node, onNavigate }: { node: TreeNode; onNavigate?: () => void }) {
  const pathname = usePathname();
  const route = `/tutorials/${node.slug}`;
  const [override, setOverride] = useState<{ path: string; open: boolean } | null>(null);
  const isOpen = override?.path === pathname
    ? override.open
    : pathname === route || pathname.startsWith(route + '/');

  if (node.type === 'folder') {
    const hasClickableIndex = node.hasIndex;
    const isFolderActive = pathname === `/tutorials/${node.slug}`;

    return (
      <li>
        <div className="flex items-center justify-between py-1 px-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={() => setOverride({ path: pathname, open: !isOpen })}
            className="flex items-center gap-2 flex-1 text-left font-semibold"
          >
            <FolderIcon isOpen={isOpen} />
            <span className="min-w-0 break-words">{node.frontmatter?.title || node.name}</span>
          </button>
          {hasClickableIndex && (
            <Link
              href={route}
              prefetch={false}
              onClick={onNavigate}
              aria-current={isFolderActive ? "page" : undefined}
              className={`text-xs px-2 py-0.5 rounded ${
                isFolderActive
                  ? 'bg-blue-600 text-white font-bold'
                  : 'text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              View
            </Link>
          )}
        </div>
        {isOpen && node.children && node.children.length > 0 && (
          <ul className="pl-4 mt-1 space-y-1 border-l border-zinc-200 dark:border-zinc-800">
            {node.children.map((child: TreeNode) => (
              <FileTreeNode key={child.slug} node={child} onNavigate={onNavigate} />
            ))}
          </ul>
        )}
      </li>
    );
  }

  const isActive = pathname === `/tutorials/${node.slug}`;

  return (
    <li>
      <Link
        href={route}
        prefetch={false}
        onClick={onNavigate}
        aria-current={isActive ? "page" : undefined}
        className={`flex items-center gap-2 py-1.5 px-2 rounded-md transition-colors ${
          isActive
            ? 'bg-blue-600 text-white font-semibold'
            : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
        }`}
      >
        <FileIcon />
        <span>{node.frontmatter?.title || node.name}</span>
      </Link>
    </li>
  );
}
