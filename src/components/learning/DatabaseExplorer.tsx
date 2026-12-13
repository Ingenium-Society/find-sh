'use client';

import { useId, useState } from 'react';
import { databaseNext, initialDatabase, visibleTasks } from '@/lib/learning/web-models';
import { buttonClass, fieldClass, LearningPanel } from './LearningControls';

export default function DatabaseExplorer() {
  const id = useId();
  const [state, setState] = useState(initialDatabase);
  const [mode, setMode] = useState<'sql' | 'document'>('sql');
  const [title, setTitle] = useState('');
  const [openOnly, setOpenOnly] = useState(false);
  const [message, setMessage] = useState('Ready. Try a read, create, update or delete.');
  const rows = visibleTasks(state, openOnly);
  return (
    <LearningPanel title="Database explorer" description="The same fictional tasks in two data models. All changes are temporary in browser memory; no SQL or document commands execute.">
      <div className="flex flex-wrap gap-2">
        <button type="button" className={buttonClass} aria-pressed={mode === 'sql'} onClick={() => setMode('sql')}>Relational tables {mode === 'sql' ? '✓' : ''}</button>
        <button type="button" className={buttonClass} aria-pressed={mode === 'document'} onClick={() => setMode('document')}>Documents {mode === 'document' ? '✓' : ''}</button>
      </div>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">Houses: 1 = Aquila; 2 = Phoenix. A task&apos;s house ID refers to a house record.</p>
      {mode === 'sql' ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <caption className="mb-2 text-left font-semibold">tasks table</caption>
            <thead><tr>{['id (PK)', 'house_id (FK)', 'title', 'done'].map(h => <th key={h} scope="col" className="border-b border-zinc-300 p-2 dark:border-zinc-700">{h}</th>)}</tr></thead>
            <tbody>{rows.map(row => <tr key={row.id} className="border-b border-zinc-200 dark:border-zinc-800"><td className="p-2">{row.id}</td><td className="p-2">{row.houseId}</td><td className="min-w-24 break-words p-2">{row.title}</td><td className="p-2">{row.done ? 1 : 0}</td></tr>)}</tbody>
          </table>
        </div>
      ) : (
        <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-md bg-zinc-100 p-3 text-xs dark:bg-zinc-950">{JSON.stringify(rows.map(row => ({ _id: row.id, houseId: row.houseId, title: row.title, done: row.done })), null, 2)}</pre>
      )}
      <p className="rounded bg-zinc-100 p-2 font-mono text-xs dark:bg-zinc-950">{mode === 'sql' ? (openOnly ? 'SELECT * FROM tasks WHERE done = 0;' : 'SELECT * FROM tasks;') : (openOnly ? 'db.tasks.find({ done: false })' : 'db.tasks.find({})')}</p>
      <label className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={openOnly} onChange={e => setOpenOnly(e.target.checked)} /> Show only open tasks</label>
      <form className="space-y-2" onSubmit={e => {
        e.preventDefault();
        if (!title.trim() || title.length > 100) return;
        setState(old => databaseNext(old, { type: 'add', title }));
        setTitle('');
        setMessage('Created a task for Aquila.');
      }}>
        <label htmlFor={id + '-title'} className="block font-medium">New fictional task</label>
        <input id={id + '-title'} className={fieldClass} value={title} maxLength={100} onChange={e => setTitle(e.target.value)} />
        <button type="submit" className={buttonClass} disabled={!title.trim()}>Create task</button>
      </form>
      <ul className="space-y-2">
        {rows.map(row => <li key={row.id} className="flex flex-wrap items-center gap-2 rounded border border-zinc-200 p-2 dark:border-zinc-700">
          <span className="min-w-0 flex-1 break-words">{row.title} · {row.done ? 'Complete' : 'Open'}</span>
          <button type="button" className={buttonClass} aria-label={'Toggle ' + row.title} onClick={() => { setState(old => databaseNext(old, { type: 'toggle', id: row.id })); setMessage('Updated task ' + row.id + '.'); }}>Toggle</button>
          <button type="button" className={buttonClass} aria-label={'Delete ' + row.title} onClick={() => { setState(old => databaseNext(old, { type: 'delete', id: row.id })); setMessage('Deleted task ' + row.id + '.'); }}>Delete</button>
        </li>)}
      </ul>
      <button type="button" className={buttonClass} onClick={() => { setState(initialDatabase()); setTitle(''); setOpenOnly(false); setMode('sql'); setMessage('Practice data reset.'); }}>Reset database</button>
      <p role="status" className="text-sm">{message} Showing {rows.length} of {state.tasks.length} tasks.</p>
    </LearningPanel>
  );
}
