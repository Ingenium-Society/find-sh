export interface PracticeTask {
  id: number;
  houseId: number;
  title: string;
  done: boolean;
}

export interface DatabaseState {
  tasks: PracticeTask[];
  nextId: number;
}

export type DatabaseAction =
  | { type: 'add'; title: string }
  | { type: 'toggle'; id: number }
  | { type: 'delete'; id: number }
  | { type: 'reset' };

export function initialDatabase(): DatabaseState {
  return {
    tasks: [
      { id: 1, houseId: 1, title: 'Sketch layout', done: false },
      { id: 2, houseId: 2, title: 'Build task list', done: true },
    ],
    nextId: 3,
  };
}

export function databaseNext(state: DatabaseState, action: DatabaseAction): DatabaseState {
  switch (action.type) {
    case 'reset': return initialDatabase();
    case 'add': {
      const title = action.title.trim();
      if (!title || title.length > 100) return state;
      return {
        tasks: [...state.tasks, { id: state.nextId, houseId: 1, title, done: false }],
        nextId: state.nextId + 1,
      };
    }
    case 'toggle':
      return { ...state, tasks: state.tasks.map(task => task.id === action.id ? { ...task, done: !task.done } : task) };
    case 'delete':
      return { ...state, tasks: state.tasks.filter(task => task.id !== action.id) };
  }
}

export function visibleTasks(state: DatabaseState, openOnly: boolean): PracticeTask[] {
  return state.tasks.filter(task => !openOnly || !task.done);
}

export type ApiMethod = 'GET' | 'POST' | 'DELETE';
export type ApiPath = '/api/tasks' | '/missing';
export type ApiBody = 'valid' | 'empty';

export function apiFixture(method: ApiMethod, path: ApiPath, body: ApiBody): { status: number; reason: string; body: unknown } {
  if (path === '/missing') return { status: 404, reason: 'Not Found', body: { error: 'Resource does not exist' } };
  if (method === 'GET') return { status: 200, reason: 'OK', body: initialDatabase().tasks };
  if (method === 'DELETE') return { status: 405, reason: 'Method Not Allowed', body: { error: 'This fixture does not implement DELETE' } };
  if (body === 'empty') return { status: 400, reason: 'Bad Request', body: { error: 'Title is required' } };
  return { status: 201, reason: 'Created', body: { id: 3, houseId: 1, title: 'Review design', done: false } };
}
