---
title: "React + Next.js quick start"
category: "Software Engineering"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 12
---

# React + Next.js quick start

Choose this path if you want a React app with file-based routes and server capabilities, or want to contribute code to find-sh. Read [React's Quick Start](https://react.dev/learn) first.

```bash
npx create-next-app@latest club-tasks-next --use-npm
cd club-tasks-next
npm run dev
```

Choose TypeScript and the App Router. Use recommended defaults where appropriate. Open the local URL from the terminal. Create public/tasks.json:

```json
[
  { "id": 1, "title": "Sketch layout", "done": false },
  { "id": 2, "title": "Build task list", "done": true }
]
```

Replace app/page.tsx (or src/app/page.tsx if you chose the src directory):

```tsx
"use client";

import { useState } from "react";

type Task = { id: number; title: string; done: boolean };

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false;
  const task = value as Record<string, unknown>;
  return typeof task.id === "number" &&
    typeof task.title === "string" &&
    typeof task.done === "boolean";
}

function TaskRow({ task, toggle }: { task: Task; toggle: () => void }) {
  return <li>
    <label>
      <input type="checkbox" checked={task.done} onChange={toggle} />
      {task.title}
    </label>
  </li>;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [status, setStatus] = useState("Ready");
  const [loading, setLoading] = useState(false);

  async function loadTasks() {
    setLoading(true);
    setStatus("Loading...");
    try {
      const response = await fetch("/tasks.json");
      if (!response.ok) throw new Error("HTTP " + response.status);
      const data: unknown = await response.json();
      if (!Array.isArray(data) || !data.every(isTask)) {
        throw new Error("Invalid task data");
      }
      setTasks(data);
      setStatus("Loaded");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  function toggleTask(id: number) {
    setTasks(old => old.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  }

  return <main>
    <h1>Club task board</h1>
    <button type="button" disabled={loading} onClick={loadTasks}>Load tasks</button>
    <p role="status">{status}</p>
    <p>{tasks.filter(task => !task.done).length} open</p>
    <ul>{tasks.map(task =>
      <TaskRow key={task.id} task={task} toggle={() => toggleTask(task.id)} />
    )}</ul>
  </main>;
}
```

React handles the component and state in the browser. The use client directive marks this interactive component boundary. Other App Router pages can remain server components; server-only data and credentials must stay on the server.

Create app/about/page.tsx (inside src if your project uses src):

```tsx
export default function About() {
  return <main><h1>About the club task board</h1></main>;
}
```

Visit /about. Next.js can implement backend endpoints in route.ts files; that does not mean every Next.js project needs a backend. Static exports have server-feature restrictions.

Stop the dev server, run npm run build, and if your scaffold provides it run npm run start. Verify the fixture loads and the checkbox changes state. If a load fails, check the Network tab and file path. The fixture remains unchanged by browser state.

**Checkpoint:** demonstrate both routes, data loading, an error state and the build. Explain why an interactive component uses the client boundary.

## References & Further Reading

- [Next.js — Installation](https://nextjs.org/docs/app/getting-started/installation)
- [Next.js — Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js — Public folder](https://nextjs.org/docs/app/api-reference/file-conventions/public-folder)
- [React — Quick start](https://react.dev/learn)

## Next

Optional [backend and persistence](/tutorials/software-engineering/backend-and-persistence), or [test and ship](/tutorials/software-engineering/test-and-ship).
