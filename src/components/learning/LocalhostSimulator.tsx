'use client';

import { useId, useState } from 'react';
import { requestResult, type RequestResult } from '@/lib/learning/models';
import { buttonClass, fieldClass, LearningPanel, StateTile } from './LearningControls';

export default function LocalhostSimulator() {
  const id = useId();
  const [running, setRunning] = useState(false);
  const [port, setPort] = useState(3000);
  const [path, setPath] = useState('/');
  const [result, setResult] = useState<RequestResult | null>(null);
  function reset() {
    setRunning(false);
    setPort(3000);
    setPath('/');
    setResult(null);
  }
  return (
    <LearningPanel title="Localhost simulator" description="Start a pretend server, choose an address and send a simulated request. Nothing is sent over a network.">
      <div className="grid items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <StateTile label="Browser · client" value={`localhost:${port}${path}`} detail="Asks for a resource at an address and port." />
        <div className="text-center text-xs text-zinc-600 dark:text-zinc-400"><span className="block">Request →</span><span className="block">← Response</span></div>
        <StateTile label="Local server" value={running ? 'Running · port 3000' : 'Stopped'} detail="Listens for requests only when running." />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor={id + '-port'} className="block font-medium">Browser port</label>
          <select id={id + '-port'} className={fieldClass} value={port} onChange={e => { setPort(Number(e.target.value)); setResult(null); }}>
            <option value={3000}>3000 · expected port</option>
            <option value={3001}>3001 · wrong port</option>
          </select>
        </div>
        <div className="space-y-1">
          <label htmlFor={id + '-path'} className="block font-medium">Resource</label>
          <select id={id + '-path'} className={fieldClass} value={path} onChange={e => { setPath(e.target.value); setResult(null); }}>
            <option value="/">/ · existing page</option>
            <option value="/missing">/missing · missing page</option>
          </select>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={buttonClass} onClick={() => { setRunning(v => !v); setResult(null); }}>{running ? 'Stop server' : 'Start server'}</button>
        <button type="button" className={buttonClass} onClick={() => setResult(requestResult(running, port, path))}>Send request</button>
        <button type="button" className={buttonClass} onClick={reset}>Reset</button>
      </div>
      <div role="status" className="space-y-1 rounded-md bg-blue-50 p-3 text-blue-950 dark:bg-blue-950/50 dark:text-blue-100">
        <p className="font-semibold">{result?.label ?? 'Ready to request'}</p>
        <p>{result?.detail ?? 'Predict what happens before sending a request.'}</p>
      </div>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">Compare a stopped server, a working request, the wrong port and a missing page. A connection failure is not an HTTP response.</p>
    </LearningPanel>
  );
}
