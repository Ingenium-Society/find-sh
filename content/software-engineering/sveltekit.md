---
title: "Svelte + SvelteKit quick start"
category: "Software Engineering"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 10
---

# Svelte + SvelteKit quick start

Choose this path if you want a small, approachable full-stack framework. Use a fresh project folder:

```bash
npx sv create club-tasks-svelte
cd club-tasks-svelte
npm install
npm run dev
```

Choose the minimal SvelteKit template, TypeScript, and npm. Skip optional addons unless your mentor requests one. If the CLI already installed packages, you do not need to repeat the install. Open the local URL it prints.

Create `static/tasks.json`:

```json
[
  { "id": 1, "title": "Sketch layout", "done": false },
  { "id": 2, "title": "Build task list", "done": true }
]
```

Create `src/routes/TaskRow.svelte`:

```svelte
<script lang="ts">
  type Task = { id: number; title: string; done: boolean };
  let { task, toggle }: { task: Task; toggle: () => void } = $props();
</script>

<li>
  <label>
    <input type="checkbox" checked={task.done} onchange={toggle} />
    {task.title}
  </label>
</li>
```

Replace `src/routes/+page.svelte`:

```svelte
<script lang="ts">
  import TaskRow from "./TaskRow.svelte";
  type Task = { id: number; title: string; done: boolean };
  let tasks = $state<Task[]>([]);
  let status = $state("Ready");
  let loading = $state(false);
  let openCount = $derived(tasks.filter(task => !task.done).length);

  function isTask(value: unknown): value is Task {
    if (typeof value !== "object" || value === null) return false;
    const task = value as Record<string, unknown>;
    return typeof task.id === "number" &&
      typeof task.title === "string" &&
      typeof task.done === "boolean";
  }

  async function loadTasks() {
    loading = true;
    status = "Loading...";
    try {
      const response = await fetch("/tasks.json");
      if (!response.ok) throw new Error("HTTP " + response.status);
      const data: unknown = await response.json();
      if (!Array.isArray(data) || !data.every(isTask)) {
        throw new Error("Invalid task data");
      }
      tasks = data;
      status = "Loaded";
    } catch (error) {
      status = error instanceof Error ? error.message : "Request failed";
    } finally {
      loading = false;
    }
  }

  function toggleTask(id: number) {
    tasks = tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    );
  }
</script>

<main>
  <h1>Club task board</h1>
  <button type="button" disabled={loading} onclick={loadTasks}>Load tasks</button>
  <p role="status">{status}</p>
  <p>{openCount} open</p>
  <ul>
    {#each tasks as task (task.id)}
      <TaskRow {task} toggle={() => toggleTask(task.id)} />
    {/each}
  </ul>
</main>
```

Svelte's state and derived values update the UI when data changes. A component receives props; the parent owns the tasks. To create an About route, add src/routes/about/+page.svelte with a heading, then visit /about. SvelteKit can also serve backend endpoints through +server.ts files; server-only code belongs on the server.

Run `npm run check` if the scaffold supplies it, then `npm run build`. Test loading, toggling, and reloading a missing fixture. Changes are temporary; loading the fixture again resets them. Deployment depends on the selected adapter.

**Checkpoint:** demonstrate the working task board and explain props, state and the route folder.

## References & Further Reading

- [SvelteKit — Creating a project](https://svelte.dev/docs/kit/creating-a-project)
- [SvelteKit — Project structure](https://svelte.dev/docs/kit/project-structure)
- [Svelte — State](https://svelte.dev/docs/svelte/%24state)
- [Svelte — Derived](https://svelte.dev/docs/svelte/%24derived)

## Next

Optional [backend and persistence](/tutorials/software-engineering/backend-and-persistence), or [test and ship](/tutorials/software-engineering/test-and-ship).
