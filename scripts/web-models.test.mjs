import test from 'node:test';
import assert from 'node:assert/strict';
import { initialDatabase, databaseNext, visibleTasks, apiFixture } from '../src/lib/learning/web-models.ts';

test('database CRUD uses stable IDs, filters, validates and resets', () => {
  const initial = initialDatabase();
  assert.equal(visibleTasks(initial, true).length, 1);
  assert.deepEqual(databaseNext(initial, {type:'add',title:'  '}), initial);
  const added = databaseNext(initial, {type:'add',title:' Review '});
  assert.equal(added.tasks.length, 3);
  assert.equal(added.tasks[2].title, 'Review');
  assert.equal(added.tasks[2].id, 3);
  const toggled = databaseNext(added, {type:'toggle',id:3});
  assert.equal(toggled.tasks[2].done, true);
  assert.equal(visibleTasks(toggled,true).length, 1);
  const deleted = databaseNext(toggled,{type:'delete',id:3});
  assert.equal(deleted.tasks.length, 2);
  assert.equal(databaseNext(deleted,{type:'add',title:'Next'}).tasks[2].id, 4);
  assert.deepEqual(databaseNext(deleted,{type:'reset'}), initial);
});
test('API fixture reports status and errors without network access', () => {
  assert.equal(apiFixture('GET','/api/tasks','valid').status, 200);
  assert.equal(apiFixture('POST','/api/tasks','valid').status, 201);
  assert.equal(apiFixture('POST','/api/tasks','empty').status, 400);
  assert.equal(apiFixture('GET','/missing','valid').status, 404);
  assert.equal(apiFixture('DELETE','/api/tasks','valid').status, 405);
});
