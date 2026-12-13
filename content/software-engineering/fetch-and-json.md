---
title: "Fetch and JSON"
category: "Software Engineering"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 6
---

# Fetch and JSON

Use a local JSON fixture before relying on a live API. In web-practice, create `tasks.json`:

```json
[
  { "id": 1, "title": "Sketch layout", "done": false },
  { "id": 2, "title": "Build task list", "done": true }
]
```

Open the folder's terminal. Install Vite as a local development tool so the browser can request the file over HTTP rather than file://:

```bash
npm init -y
npm install -D vite
npx vite
```

Open the URL printed by Vite. Replace script.js with:

```javascript
async function loadTasks() {
  const list = document.querySelector("#tasks");
  const summary = document.querySelector("#summary");
  const button = document.querySelector("#complete");
  button.disabled = true;
  summary.textContent = "Loading...";
  try {
    const response = await fetch("./tasks.json");
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    const tasks = await response.json();
    if (!Array.isArray(tasks) || !tasks.every(task =>
      task && typeof task.title === "string" &&
      typeof task.done === "boolean"
    )) {
      throw new Error("Invalid task data");
    }
    list.replaceChildren();
    for (const task of tasks) {
      const item = document.createElement("li");
      item.textContent = task.title + (task.done ? " (complete)" : "");
      list.append(item);
    }
    summary.textContent = tasks.filter(task => !task.done).length + " tasks open";
  } catch (error) {
    summary.textContent = "Could not load tasks: " + error.message;
  }
}

loadTasks();
```

The old completion button is intentionally disabled in this loading-only example; the framework exercise will restore interaction. Await waits for a promise; async marks a function that can await. Fetch does not automatically reject for every HTTP error, so check response.ok. A successful status does not guarantee valid JSON or the expected data shape.

Rename tasks.json temporarily and reload; you should see an error. Restore it. Inspect the Network panel and compare the successful and failed requests. If a dev server returns HTML for a missing file, JSON parsing can fail even on a successful HTTP status.

Never expose API keys in browser code. A CORS error is a browser-enforced cross-origin policy issue, not permission to disable browser protection.

**Checkpoint:** demonstrate loading success and failure, and explain why type declarations alone cannot validate a server response.

## References & Further Reading

- [MDN — Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [Vite — Getting started](https://vite.dev/guide/)

## Next

[Relational databases and SQL](/tutorials/software-engineering/sql)
