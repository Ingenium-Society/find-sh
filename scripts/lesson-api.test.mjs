// Execute the exact SQLite example from the learner's Markdown lesson.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';

test('local teaching API creates, validates, persists, updates and deletes tasks', {timeout:30000}, async () => {
  const raw = await readFile('content/software-engineering/backend-and-persistence.md','utf8');
  const source = raw.match(/```javascript\n([\s\S]*?)\n```/)?.[1];
  assert.ok(source);
  const dir = await mkdtemp(path.join(tmpdir(),'find-sh-api-'));
  const url = 'http://127.0.0.1:3101/api/tasks';
  let child;
  async function start() {
    child = spawn(process.execPath,['server.mjs'],{cwd:dir,stdio:'ignore'});
    for (let i=0;i<80;i++) {
      if (child.exitCode !== null) throw new Error('API exited before becoming ready');
      try { const response = await fetch(url); if (response.ok) return; } catch { /* retry startup */ }
      await delay(100);
    }
    throw new Error('API failed to become ready');
  }
  async function stop() {
    if (!child || child.exitCode !== null || child.signalCode !== null) return;
    const exited = new Promise(resolve => child.once('exit',resolve));
    child.kill();
    await exited;
  }
  async function send(method, suffix='', body) {
    return fetch(url+suffix,{method,headers:{'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});
  }
  try {
    await writeFile(path.join(dir,'server.mjs'),source);
    await start();
    assert.deepEqual(await (await send('GET')).json(),[]);
    assert.equal((await send('POST','',{title:'  '})).status,400);
    const created = await send('POST','',{title:'Review design'});
    assert.equal(created.status,201);
    const task = await created.json();
    assert.equal(task.done,false);
    await stop();
    await start();
    assert.deepEqual(await (await send('GET')).json(),[task]);
    assert.equal((await send('PATCH','/'+task.id,{done:'yes'})).status,400);
    const updated = await send('PATCH','/'+task.id,{done:true});
    assert.equal(updated.status,200);
    assert.equal((await updated.json()).done,true);
    assert.equal((await send('DELETE','/'+task.id)).status,200);
    assert.equal((await send('DELETE','/'+task.id)).status,404);
    assert.deepEqual(await (await send('GET')).json(),[]);
  } finally {
    await stop();
    await rm(dir,{recursive:true,force:true});
  }
});
