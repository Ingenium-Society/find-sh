'use client';

import { useId, useState } from 'react';
import { apiFixture, type ApiBody, type ApiMethod, type ApiPath } from '@/lib/learning/web-models';
import { buttonClass, fieldClass, LearningPanel, StateTile } from './LearningControls';

export default function ApiPlayground() {
  const id = useId();
  const [method, setMethod] = useState<ApiMethod>('GET');
  const [path, setPath] = useState<ApiPath>('/api/tasks');
  const [body, setBody] = useState<ApiBody>('valid');
  const [result, setResult] = useState<ReturnType<typeof apiFixture> | null>(null);
  return (
    <LearningPanel title="API request playground" description="Predict the response, then send a fixed simulated request. No network or real database is involved.">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={id + '-method'} className="block font-medium">Method</label>
          <select id={id + '-method'} className={fieldClass} value={method} onChange={e => { setMethod(e.target.value as ApiMethod); setResult(null); }}>
            <option>GET</option><option>POST</option><option>DELETE</option>
          </select>
        </div>
        <div>
          <label htmlFor={id + '-path'} className="block font-medium">Endpoint</label>
          <select id={id + '-path'} className={fieldClass} value={path} onChange={e => { setPath(e.target.value as ApiPath); setResult(null); }}>
            <option>/api/tasks</option><option>/missing</option>
          </select>
        </div>
      </div>
      {method === 'POST' && <div>
        <label htmlFor={id + '-body'} className="block font-medium">POST body</label>
        <select id={id + '-body'} className={fieldClass} value={body} onChange={e => { setBody(e.target.value as ApiBody); setResult(null); }}>
          <option value="valid">Valid title</option><option value="empty">Empty title</option>
        </select>
      </div>}
      <div className="grid gap-2 sm:grid-cols-2">
        <StateTile label="Client request" value={method + ' ' + path} detail={method === 'POST' ? JSON.stringify({ title: body === 'valid' ? 'Review design' : '' }) : 'No request body in this fixture.'} />
        <StateTile label="Server response" value={result ? result.status + ' ' + result.reason : 'Not sent'} detail="The server chooses the response based on the endpoint, method and input." />
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={buttonClass} onClick={() => setResult(apiFixture(method, path, body))}>Send API request</button>
        <button type="button" className={buttonClass} onClick={() => { setMethod('GET'); setPath('/api/tasks'); setBody('valid'); setResult(null); }}>Reset</button>
      </div>
      <div role="status" className="space-y-2">
        {result && <><p className="font-medium">{result.status} {result.reason}</p><pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-md bg-zinc-100 p-3 text-xs dark:bg-zinc-950">{JSON.stringify(result.body, null, 2)}</pre></>}
      </div>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">Responses are fixtures, not a persistent service. A simulated 201 does not change the next GET.</p>
    </LearningPanel>
  );
}
