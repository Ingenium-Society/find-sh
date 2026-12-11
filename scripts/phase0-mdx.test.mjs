// Regression: exercise the installed next-mdx-remote v6 RSC compiler,
// including its default expression blocking, using the real lesson.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import matter from 'gray-matter';
import remarkGfm from 'remark-gfm';
import { compileMDX } from 'next-mdx-remote/rsc';
import { parseQuizQuestions, gradeQuiz } from '../src/lib/learning/models.ts';

test('Phase 0 MDX delivers all six questions with JavaScript blocked', async () => {
  const raw = await readFile('docs/phase-0-preview/checkpoint.mdx', 'utf8');
  let received;
  function Quiz(props) {
    received = parseQuizQuestions(props.questionsJson);
    return createElement('div', null, received ? 'Quiz fixture loaded' : 'Quiz fixture missing');
  }
  const { content } = await compileMDX({
    source: matter(raw).content,
    components: { Quiz },
    options: {
      parseFrontmatter: false,
      blockJS: true,
      mdxOptions: { remarkPlugins: [remarkGfm] },
    },
  });
  const html = renderToStaticMarkup(content);
  assert.match(html, /Quiz fixture loaded/);
  assert.ok(received);
  assert.equal(received.length, 6);
  assert.deepEqual(received.map(q => q.id), ['memory', 'process', 'os', 'trace', 'localhost', 'http']);
  assert.deepEqual(received.map(q => q.answerId), ['b', 'a', 'b', 'c', 'a', 'b']);
  const answers = Object.fromEntries(received.map(q => [q.id, q.answerId]));
  assert.equal(gradeQuiz(received, answers).correct, 6);
  assert.match(html, /Practical checkpoint/);
});
