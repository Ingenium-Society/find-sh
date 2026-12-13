---
title: "React + Vite quick start"
category: "Software Engineering"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 11
---

# React + Vite quick start

Choose this path for a frontend-focused React project. Vite provides tooling and a local server; it is not a backend framework.

```bash
npm create vite@latest club-tasks-vite -- --template react-ts
cd club-tasks-vite
npm install
npm run dev
```

Use the local URL printed by Vite. Create public/tasks.json:

```json
[
  { "id": 1, "title": "Sketch layout", "done": false },
  { "id": 2, "title": "Build task list", "done": true }
]
```

Replace src/App.tsx:

```tsx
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

JSX describes the UI. useState stores component state; its setter schedules an update. TaskRow receives props, and the parent updates the array immutably. The event handler loads data only when requested. Vite serves public files at the root URL in this default local setup. If deploying under a subpath, adjust the asset URL to the configured base.

Run `npm run build`, then `npm run preview` to check the local build. Output is typically in dist/. For this exercise, no router is needed. If a project requires client-side routing, review routing options with your mentor.

There is no backend here: changing the checkbox updates browser memory. A real multi-user application needs a backend or appropriately secured data service.

**Checkpoint:** load tasks, toggle a task, temporarily rename the fixture to test an error, restore it, and run the production build.

## References & Further Reading

- [Vite — Getting started](https://vite.dev/guide/)
- [Vite — Assets](https://vite.dev/guide/assets)
- [React — Quick start](https://react.dev/learn)

## Next

Optional [backend and persistence](/tutorials/software-engineering/backend-and-persistence), or [test and ship](/tutorials/software-engineering/test-and-ship).
