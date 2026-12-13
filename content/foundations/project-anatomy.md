---
title: "What makes a software project work?"
category: "Engineering Foundations"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 5
---

# What makes a software project work?

A project is more than the code you write. The runtime executes it, dependencies provide reusable features, configuration changes behavior and the README tells people how to run it.

Create a new folder named `hello-project` inside your projects folder. Open it in the editor and create these files:

```text
hello-project/
  README.md
  hello.js
  package.json
```

**hello.js**

```javascript
console.log("Hello Ingenium");
```

**package.json**

```json
{
  "name": "hello-project",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "start": "node hello.js"
  }
}
```

Save the files. Run `node hello.js` and `npm start` in the project folder. Both should print the same message. Native Windows users may use `npm.cmd start`.

The script is a named command in the manifest. A **library** provides reusable functionality you call; a **framework** gives an application conventions and structure. You will meet both in the web track.

| File or tool | Purpose |
| --- | --- |
| hello.js | Your source code |
| Node.js | Runtime |
| npm | Package manager and script runner |
| package.json | Project manifest |
| README.md | Human-readable setup and usage instructions |

Write your README with the purpose and exact run command. If npm says it cannot find package.json, locate the folder using [files and paths](/tutorials/foundations/files-and-paths).

**Checkpoint:** someone else can run your project using just its README.

## References & Further Reading

- [Node.js — Introduction](https://nodejs.org/learn/getting-started/introduction-to-nodejs)
- [npm — package.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json)

## Next

[Dependencies and configuration](/tutorials/foundations/dependencies)
