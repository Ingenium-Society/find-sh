---
title: "C1 — Run and understand the project"
category: "Project"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 1
---

# C1 — Run and understand the project

**Outcome:** run a real project from its README, make one small documentation change on a branch, and verify it locally.

Choose the correct terminal using the [platform setup guide](/tutorials/foundations/setup). Fork [Ingenium-Society/find-sh](https://github.com/Ingenium-Society/find-sh) first if you do not have write access. Clone your fork (replace YOUR-USERNAME) from your own projects folder:

```bash
git clone https://github.com/YOUR-USERNAME/find-sh.git
cd find-sh
git remote add upstream https://github.com/Ingenium-Society/find-sh.git
git switch -c improve-tutorial
```

If you have club write access, clone the club URL instead; do not add a duplicate upstream remote. Native PowerShell supports these Git commands. Check `git remote -v` and `git status`.

Open the folder in VS Code. Inspect README.md, AGENTS.md, content/, package.json and package-lock.json. Use a clean locked install and run the dev server:

```bash
npm ci
npm run dev
```

Native PowerShell can use `npm.cmd ci` and `npm.cmd run dev`. Open the local URL printed by the terminal. It is often http://localhost:3000; if that port is in use, read the actual URL. No public deployment is happening.

Edit one unclear sentence in an existing Markdown page under content/, save and refresh. Confirm the change on its real route. Stop the server with Ctrl+C, then try refreshing: you should no longer receive a response from that local server. Restart it and verify your edit again. Use [When It Breaks](/tutorials/first-project/when-it-breaks) if you hit an error.

**Checkpoint:** explain what the README, manifest and lockfile each do; show the running page and the changed sentence.

## References & Further Reading

- [npm — npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/)
- [GitHub — Fork a repository](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo)

## Next

[Ship a meaningful contribution](/tutorials/first-project/ship-it)
