---
title: "Backend and persistence (optional extension)"
category: "Software Engineering"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 13
---

# Backend and persistence (optional extension)

The task board currently loads a fixture and changes browser memory. A backend is needed when clients must share data, apply server-side rules and persist updates. This extension demonstrates a real local HTTP API without adding a cloud service or dependency.

Use a new folder named `task-api`. Create `server.mjs`. This example uses the built-in Node HTTP module and a local JSON file as a first persistence exercise, not a production database. Start with fictional data only.

```javascript
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";

const file = new URL("./tasks.json", import.meta.url);
let tasks = [{ id: 1, title: "Sketch layout", done: false }];
try {
  tasks = JSON.parse(await readFile(file, "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  await writeFile(file, JSON.stringify(tasks, null, 2));
}

function respond(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

const server = createServer(async (req, res) => {
  if (req.url !== "/api/tasks") {
    return respond(res, 404, { error: "Not found" });
  }
  if (req.method === "GET") {
    return respond(res, 200, tasks);
  }
  if (req.method !== "POST") {
    return respond(res, 405, { error: "Method not allowed" });
  }

  try {
    const chunks = [];
    let bytes = 0;
    for await (const chunk of req) {
      bytes += chunk.length;
      if (bytes > 4096) {
        return respond(res, 413, { error: "Request too large" });
      }
      chunks.push(chunk);
    }
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (typeof body?.title !== "string" ||
        !body.title.trim() || body.title.length > 100) {
      return respond(res, 400, { error: "Invalid title" });
    }
    const task = {
      id: Math.max(0, ...tasks.map(item => item.id)) + 1,
      title: body.title.trim(),
      done: false
    };
    // Single-user practice only: serialize requests manually by testing one at a time.
    const next = [...tasks, task];
    await writeFile(file, JSON.stringify(next, null, 2));
    tasks = next;
    return respond(res, 201, task);
  } catch (error) {
    const invalid = error instanceof SyntaxError;
    return respond(res, invalid ? 400 : 500, {
      error: invalid ? "Invalid JSON" : "Could not save task"
    });
  }
});

server.listen(3101, "127.0.0.1", () => {
  console.log("Local API: http://127.0.0.1:3101/api/tasks");
});
```

Run node server.mjs. Visit the printed URL to see GET data. In another terminal, send a POST (Bash/Zsh):

```bash
curl -i -X POST http://127.0.0.1:3101/api/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Review design"}'
```

PowerShell:

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:3101/api/tasks -ContentType application/json -Body '{"title":"Review design"}'
```

Refresh the GET URL. Stop the API, restart it and verify the saved task still exists. Send an empty title and observe the validation error. Do not run multiple writes concurrently: the JSON-file example does not implement transactions or safe concurrent writes. Keep the server bound to loopback; never expose this teaching API publicly. It has no authentication, authorization or production-grade storage.

## Move from file storage to a database

The SQL lesson taught tables and constraints. A real backend can replace the file operations with database queries, using parameterized INSERT/SELECT/UPDATE/DELETE and transactions. Start with local SQLite; choose PostgreSQL or a document database when project requirements justify it. Ask your mentor before using student records or public deployment.

To connect a framework frontend, serve frontend and API from the same origin or use the framework's development proxy/route handler. Do not add permissive cross-origin rules or place database credentials in the browser. The separate API demo is sufficient for this checkpoint.

**Checkpoint:** show an API request, server-side validation failure and data surviving a restart. Explain why a JSON file is not equivalent to a concurrent database.

## References & Further Reading

- [Node.js — HTTP module](https://nodejs.org/api/http.html)
- [Node.js — File system](https://nodejs.org/api/fs.html)
- [SQLite — Appropriate uses](https://sqlite.org/whentouse.html)
- [MDN — Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

## Next

[Test and ship](/tutorials/software-engineering/test-and-ship)
