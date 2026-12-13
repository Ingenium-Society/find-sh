import { readdir, readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
async function walk(dir) {
  const entries = await readdir(dir,{withFileTypes:true});
  return (await Promise.all(entries.map(e => e.isDirectory() ? walk(dir+'/'+e.name) : [dir+'/'+e.name]))).flat();
}
const files = (await walk('content')).filter(f => /\.(md|mdx)$/.test(f));
const routes = new Map([['/tutorials','content/index.md']]);
for (const file of files) {
  const slug = file.slice(8).replace(/\.(md|mdx)$/,'');
  if (slug==='index') continue;
  routes.set('/tutorials/'+slug,file);
  if (slug.endsWith('/index')) routes.set('/tutorials/'+slug.slice(0,-6),file);
}
const origin = process.env.FIND_SH_ORIGIN || 'http://127.0.0.1:3100';
for (const [route,file] of routes) {
  const response = await fetch(origin+route,{redirect:'error'});
  assert.equal(response.status,200,route);
  const html = await response.text();
  assert.match(html,/<article\b/,route+' has no lesson article');
  const raw = await readFile(file,'utf8');
  if (raw.includes('<Quiz ')) {
    assert.ok(html.includes('Check answers'),route+' quiz not rendered');
    assert.ok(!html.includes('This quiz is unavailable because its question data is invalid'),route+' quiz data failed');
  }
  console.log('OK '+route);
}
console.log(routes.size+' tutorial routes passed');
