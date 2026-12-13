---
title: "Backend and persistence (optional extension)"
category: "Software Engineering"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 13
---

# Backend and persistence (optional extension)

Your browser-only task board loads a fixture and updates temporary state. A backend is needed when clients must share data, enforce rules and persist changes. This extension builds a small real HTTP API with SQLite. It is a local single-user teaching example, not a public deployment.

Use Node 22.13 or newer in the supported 22 LTS line. The built-in node:sqlite API is experimental in Node 22 and has changed in later releases; this example targets the Node 22 documentation. Check node --version. No npm package or paid database account is required. Create a separate scratch folder named task-api (outside your frontend), and create server.mjs:

```javascript
import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("practice.db");
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0 CHECK (done IN (0, 1))
  )
`);
const list = db.prepare("SELECT id, title, done FROM tasks ORDER BY id");
const insert = db.prepare("INSERT INTO tasks (title) VALUES (?)");
const get = db.prepare("SELECT id, title, done FROM tasks WHERE id = ?");
const update = db.prepare("UPDATE tasks SET done = ? WHERE id = ?");
const remove = db.prepare("DELETE FROM tasks WHERE id = ?");

function asTask(row) {
  return { id: row.id, title: row.title, done: Boolean(row.done) };
}

function respond(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  const chunks = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > 4096) {
      throw Object.assign(new Error("Request too large"), { status: 413 });
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw Object.assign(new Error("Invalid JSON"), { status: 400 });
  }
}

const server = createServer(async (req, res) => {
  const path = req.url ?? "";
  const match = /^\/api\/tasks\/(\d+)$/.exec(path);
  const id = match ? Number(match[1]) : null;

  try {
    if (req.method === "GET" && path === "/api/tasks") {
      return respond(res, 200, list.all().map(asTask));
    }
    if (req.method === "POST" && path === "/api/tasks") {
      const body = await readBody(req);
      if (typeof body?.title !== "string" ||
          !body.title.trim() || body.title.length > 100) {
        return respond(res, 400, { error: "Invalid title" });
      }
      const result = insert.run(body.title.trim());
      return respond(res, 201, asTask(get.get(result.lastInsertRowid)));
    }
    if (id !== null && Number.isSafeInteger(id)) {
      if (req.method === "PATCH") {
        const body = await readBody(req);
        if (typeof body?.done !== "boolean") {
          return respond(res, 400, { error: "done must be boolean" });
        }
        if (!update.run(Number(body.done), id).changes) {
          return respond(res, 404, { error: "Task not found" });
        }
        return respond(res, 200, asTask(get.get(id)));
      }
      if (req.method === "DELETE") {
        if (!remove.run(id).changes) {
          return respond(res, 404, { error: "Task not found" });
        }
        return respond(res, 200, { deleted: id });
      }
      return respond(res, 405, { error: "Method not allowed" });
    }
    return respond(res, path === "/api/tasks" ? 405 : 404, {
      error: path === "/api/tasks" ? "Method not allowed" : "Not found"
    });
  } catch (error) {
    const status = error.status === 400 || error.status === 413 ? error.status : 500;
    return respond(res, status, {
      error: status === 500 ? "Server error" : error.message
    });
  }
});

server.listen(3101, "127.0.0.1", () => {
  console.log("Local API: http://127.0.0.1:3101/api/tasks");
});
```

Run `node server.mjs`. The database is stored in practice.db in the working directory; starting the server again preserves it. Visit http://127.0.0.1:3101/api/tasks for the current list. It starts empty. In a second terminal (Bash/Zsh):

```bash
curl -i -X POST http://127.0.0.1:3101/api/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Review design"}'
curl -i http://127.0.0.1:3101/api/tasks
```

PowerShell equivalent:

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:3101/api/tasks -ContentType application/json -Body '{"title":"Review design"}'
Invoke-RestMethod -Uri http://127.0.0.1:3101/api/tasks
```

Use the ID returned by POST (replace 1 if different). In Bash/Zsh:

```bash
curl -i -X PATCH http://127.0.0.1:3101/api/tasks/1 \
  -H 'Content-Type: application/json' -d '{"done":true}'
curl -i -X DELETE http://127.0.0.1:3101/api/tasks/1
```

Native PowerShell can use Invoke-RestMethod with Method Patch or Delete. Test a missing ID and an empty title. Stop and restart after creating a new task; GET should still return that task. The prepared statements pass values separately from SQL, instead of building SQL by concatenating user input.

| Route | SQL action |
| --- | --- |
| GET /api/tasks | SELECT |
| POST /api/tasks | INSERT |
| PATCH /api/tasks/1 | UPDATE with a parameterized ID |
| DELETE /api/tasks/1 | DELETE with a parameterized ID |

The synchronous SQLite API is appropriate for this tiny local example, not a high-throughput production server. It binds only to loopback, has no authentication, authorization or production hardening, and must not be deployed publicly. Do not use real student data.

## Connect your chosen frontend (optional)

For Vite and SvelteKit, merge the following server setting into your existing vite.config.ts (keep the existing plugins):

```typescript
server: {
  proxy: {
    "/api": "http://127.0.0.1:3101"
  }
}
```

For Next.js, add this to the existing next.config.ts configuration object:

```typescript
async rewrites() {
  return [
    { source: "/api/:path*", destination: "http://127.0.0.1:3101/api/:path*" }
  ];
}
```

Restart the frontend dev server and keep the API running in a separate terminal. Change the loadTasks request from /tasks.json to /api/tasks. Click Load tasks and confirm the real data appears. This proxy example is for local development, not a production hosting configuration.

To persist a checkbox change, make toggleTask async, send a PATCH with JSON containing the new done value, check response.ok and reload tasks after success. If the request fails, show an error instead of claiming the change was saved. Do not disable CORS or embed database credentials in client code.

For a full-stack project, use the framework's server features or a separate backend appropriate to the project, and add authentication, authorization, validation, migrations, backups and safe deployment before handling real data. Local SQLite persistence on a personal machine is different from durable cloud storage on a serverless host.

**Checkpoint:** demonstrate GET, POST, validation failure, PATCH/DELETE and persistence after restart. If you connect the frontend, confirm an update survives a browser refresh. A local demo meets the learning goal.

## References & Further Reading

- [Node.js v22.13 — SQLite](https://nodejs.org/download/release/v22.13.0/docs/api/sqlite.html)
- [Node.js — HTTP](https://nodejs.org/api/http.html)
- [SQLite — Appropriate uses](https://sqlite.org/whentouse.html)
- [Vite — Server proxy](https://vite.dev/config/server-options#server-proxy)
- [Next.js — Rewrites](https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites)

## Next

[Test and ship](/tutorials/software-engineering/test-and-ship)
