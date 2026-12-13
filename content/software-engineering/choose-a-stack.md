---
title: "Choose a web development stack"
category: "Software Engineering"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 9
---

# Choose a web development stack

A framework provides conventions for building an application. Vite is a development/build tool, not a UI framework. Choose a single path after shared web fundamentals.

| Stack | Why choose it? | Built-in application/server capabilities |
| --- | --- | --- |
| Svelte + SvelteKit | Suggested beginner path, HTML-like components | File routing and server features |
| React + Vite | Frontend-focused learning, React components | Vite provides dev server/build; add backend separately |
| React + Next.js | Larger React applications and find-sh contributions | App Router, client/server components, route handlers |

SvelteKit uses Vite internally. Next.js also uses React, so its component basics transfer from React + Vite. Do not learn all three at once.

All three guides build the same fictional task board: load a static JSON fixture on demand, show loading/error states, render task components, toggle a task in browser state and build. These fixture-based examples do not persist edits on a server.

- [SvelteKit quick start](/tutorials/software-engineering/sveltekit) — default.
- [React + Vite quick start](/tutorials/software-engineering/react-vite) — frontend.
- [Next.js quick start](/tutorials/software-engineering/nextjs) — React app framework.

Once you complete your chosen guide, move to the optional [Backend and persistence](/tutorials/software-engineering/backend-and-persistence) extension or directly to [Test and ship](/tutorials/software-engineering/test-and-ship).

## References & Further Reading

- [SvelteKit — Introduction](https://svelte.dev/docs/kit/introduction)
- [Vite — Getting started](https://vite.dev/guide/)
- [React — Learn](https://react.dev/learn)
- [Next.js — Learn](https://nextjs.org/learn)

## Next

Choose [SvelteKit](/tutorials/software-engineering/sveltekit), [React + Vite](/tutorials/software-engineering/react-vite), or [Next.js](/tutorials/software-engineering/nextjs).
