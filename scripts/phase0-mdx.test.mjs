// Exercise real MDX v6 compilation of every integrated quiz with JS blocked.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import matter from 'gray-matter';
import remarkGfm from 'remark-gfm';
import { compileMDX } from 'next-mdx-remote/rsc';
import { parseQuizQuestions, gradeQuiz } from '../src/lib/learning/models.ts';

async function walk(dir) {
  const entries = await readdir(dir, {withFileTypes:true});
  const nested = await Promise.all(entries.map(entry => {
    const file = dir + '/' + entry.name;
    return entry.isDirectory() ? walk(file) : [file];
  }));
  return nested.flat();
}
const files = (await walk('content')).filter(file => /\.(md|mdx)$/.test(file));
const routes = new Set(['/tutorials']);
for (const file of files) {
  const slug = file.slice('content/'.length).replace(/\.(md|mdx)$/, '');
  routes.add('/tutorials/' + slug);
  if (slug.endsWith('/index')) routes.add('/tutorials/' + slug.slice(0,-6));
}
const quizzes = [];
for (const file of files.filter(file => file.endsWith('.mdx'))) {
  const raw = await readFile(file, 'utf8');
  if (raw.includes('<Quiz ')) quizzes.push({file, raw});
}
test('all planned module quizzes exist', () => assert.ok(quizzes.length >= 10));
for (const {file, raw} of quizzes) {
  test('MDX quiz boundary: ' + file, async () => {
    let received = null;
    function Quiz(props) {
      received = parseQuizQuestions(props.questionsJson);
      return createElement('div', null, received ? 'Quiz fixture loaded' : 'Quiz fixture missing');
    }
    function Placeholder() { return createElement('div'); }
    const { content } = await compileMDX({
      source: matter(raw).content,
      components: {Quiz, WorkflowExplorer:Placeholder, DatabaseExplorer:Placeholder},
      options: {parseFrontmatter:false, blockJS:true, mdxOptions:{remarkPlugins:[remarkGfm]}},
    });
    const html = renderToStaticMarkup(content);
    assert.match(html, /Quiz fixture loaded/);
    assert.ok(received && received.length >= 5 && received.length <= 8);
    for (const q of received) assert.ok(!q.reviewHref || routes.has(q.reviewHref), q.reviewHref);
    const answers = Object.fromEntries(received.map(q => [q.id,q.answerId]));
    assert.equal(gradeQuiz(received,answers).correct,received.length);
    if (file.endsWith('computing-fundamentals/checkpoint.mdx')) {
      assert.deepEqual(received.map(q => q.answerId), ['b','a','b','c','a','b']);
      assert.match(html,/Practical checkpoint/);
    }
  });
}
