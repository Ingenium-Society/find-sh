'use client';

import { useState } from 'react';
import { buttonClass, LearningPanel, StateTile } from './LearningControls';

const workflows = {
  wsl: {
    title: 'Development environment explorer',
    description: 'Compare where the shell, project files and runtime actually live. This is a schematic, not a real terminal.',
    steps: [
      { label: 'Windows native', tiles: [['Shell', 'PowerShell'], ['Project', 'C:/Users/you/projects'], ['Tools', 'Windows Git / Node']], detail: 'Native Windows tools and paths belong together.' },
      { label: 'WSL in a Windows folder', tiles: [['Shell', 'Ubuntu / Bash'], ['Project', '/mnt/c/Users/you/projects'], ['Tools', 'Linux Git / Node']], detail: 'Linux tools can access mounted Windows files, but file-heavy operations may be slower.' },
      { label: 'WSL in Linux home', tiles: [['Shell', 'Ubuntu / Bash'], ['Project', '/home/you/projects'], ['Tools', 'Linux Git / Node']], detail: 'Recommended WSL workflow: code . connects the Windows editor to the Linux project.' },
    ],
  },
  dependencies: {
    title: 'Project dependency explorer',
    description: 'Follow the difference between installing dependencies and running an app. This is a fixed, illustrative project.',
    steps: [
      { label: 'Clone project', tiles: [['Source', 'hello.js'], ['Manifest', 'package.json'], ['Lockfile', 'package-lock.json'], ['Installed packages', 'Not present']], detail: 'Git gives you source and dependency instructions, not generated node_modules.' },
      { label: 'npm ci', tiles: [['Source', 'hello.js'], ['Manifest', 'package.json'], ['Lockfile', 'Unchanged'], ['Installed packages', 'node_modules ready']], detail: 'A compatible lockfile determines the installed dependency tree.' },
      { label: 'npm start', tiles: [['Runtime', 'Node.js'], ['Script', 'node hello.js'], ['Installed packages', 'Available'], ['Output', 'Hello Ingenium']], detail: 'Running the script executes the app. Installing packages alone did not start it.' },
    ],
  },
  git: {
    title: 'Git contribution explorer',
    description: 'Inspect one illustrative change as it moves from working files to a reviewable pull request.',
    steps: [
      { label: 'Edit', tiles: [['Branch', 'improve-tutorial'], ['Working tree', 'README changed'], ['Staging', 'Empty'], ['Remote', 'No new commit']], detail: 'The change is local. git diff shows the unstaged edit.' },
      { label: 'Stage', tiles: [['Branch', 'improve-tutorial'], ['Working tree', 'README changed'], ['Staging', 'README selected'], ['Remote', 'No new commit']], detail: 'git add selects the change; git diff --cached shows what will be committed.' },
      { label: 'Commit', tiles: [['Branch', 'improve-tutorial'], ['Working tree', 'Clean'], ['Local history', 'New commit'], ['Remote', 'No new commit']], detail: 'A commit records the local snapshot. Nothing has been uploaded yet.' },
      { label: 'Push & review', tiles: [['Branch', 'improve-tutorial'], ['Local history', 'New commit'], ['Remote', 'Branch pushed'], ['Pull request', 'Awaiting review']], detail: 'Push to an authorized remote, then open a PR. A push alone does not merge main.' },
    ],
  },
} as const;

export default function WorkflowExplorer({ topic }: { topic: keyof typeof workflows }) {
  const [step, setStep] = useState(0);
  const workflow = workflows[topic];
  if (!workflow) return null;
  const active = workflow.steps[Math.min(step, workflow.steps.length - 1)];
  return (
    <LearningPanel title={workflow.title} description={workflow.description}>
      <div className="flex flex-wrap gap-2">
        {workflow.steps.map((item, index) => (
          <button key={item.label} type="button" className={buttonClass} aria-pressed={step === index} onClick={() => setStep(index)}>{index + 1}. {item.label}{step === index ? ' ✓' : ''}</button>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {active.tiles.map(([label, value]) => <StateTile key={label} label={label} value={value} detail="" />)}
      </div>
      <p role="status" className="rounded-md bg-blue-50 p-3 text-blue-950 dark:bg-blue-950/50 dark:text-blue-100">{active.detail}</p>
      <button type="button" className={buttonClass} onClick={() => setStep(0)}>Reset</button>
    </LearningPanel>
  );
}
