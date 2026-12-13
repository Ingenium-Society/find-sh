// Explicitly stage reviewed Phase 0 preview lessons for local validation.
// Does not commit, push, install packages, or deploy.
import { readFile, writeFile, mkdir, copyFile, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { constants } from 'node:fs';
const source = 'docs/phase-0-preview';
const target = 'content/computing-fundamentals';
const names = ['index.md', 'computer-hardware.mdx', 'operating-systems.mdx', 'program-execution.mdx', 'communication.mdx', 'checkpoint.mdx'];
const welcome = await readFile('content/index.md');
const original = createHash('sha1').update('blob ' + welcome.length + '\0').update(welcome).digest('hex');
if (original !== 'f24f72643ceaae3cb40f0e54dab7146bfcc1c966') {
  throw new Error('The welcome page has changed. Review and integrate the proposed welcome manually.');
}
let exists = false;
try { await access(target, constants.F_OK); exists = true; } catch (error) { if (error.code !== 'ENOENT') throw error; }
if (exists) throw new Error('The Phase 0 destination already exists; refusing to overwrite.');
await Promise.all([...names, 'welcome.md'].map(name => access(source + '/' + name, constants.R_OK)));
await mkdir(target);
for (const name of names) await copyFile(source + '/' + name, target + '/' + name, constants.COPYFILE_EXCL);
await writeFile('content/index.md', await readFile(source + '/welcome.md'));
console.log('Staged six Phase 0 content files and welcome page locally. Run the content check, lint, build and browser checks before committing.');
