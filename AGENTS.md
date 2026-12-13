# AGENTS.md — Ingenium Software & AI Tutorial Site

Instructions for any coding agent (or human) working in this repo. Read this before starting any task.

## What this project is

A teaching site for the Software & AI division of Ingenium Society Club. Members browse practical, code-focused tutorials through a file-explorer-style UI: a collapsible folder tree on the left, rendered content on the right — similar to VS Code or Obsidian.

**The reader is a high-schooler who has never opened a terminal.** Write for that person. Assume no prior tooling knowledge, no computer-science vocabulary, and maths no further than school gives them. They are here to build things, not to pass an exam.

**Practicality over theory is the house rule.** A page earns its place by changing what the reader can do on their own machine. Theory appears only where it changes what they type — an analogy that makes `PATH` click is doing work; a paragraph on how a shell parses tokens is not. This is an *engineering* curriculum: the goal is someone who can clone a project, run it, debug it, and ship a change.

**The curriculum has a guided core and optional references.** As of the revision 3.2 implementation branch:

1. computing-fundamentals (order 0): four lessons and checkpoint.
2. foundations (order 1): ten engineering lessons with platform-specific setup, WSL, Git and debugging.
3. first-project (order 3): two required contribution lessons; original authoring/troubleshooting pages are references.
4. software-engineering (order 4): shared JavaScript/TypeScript, web, HTTP/API, SQL/NoSQL, one of SvelteKit / React + Vite / Next.js, and test/ship. The local backend exercise is optional.
5. python (order 20) and ai-engineering (order 21): electives.
6. Original terminal, environment, package-manager and Git sections (orders 100–103): reference material. Preserve every established route.

The learner is a beginner. Teach the transferable concepts once and link to the reference library when depth is needed. A quiz is a non-blocking formative self-check, not a credential. Keep the website database-free; code samples for learner projects can teach persistence separately.

## Hard constraints — do not deviate without asking

- **No database.** Content lives entirely as `.md` / `.mdx` files on disk inside `/content`, versioned in this git repo. Updates happen by committing new/edited files, not through an admin panel.
- **MDX is supported — use it deliberately.** Both `.md` and `.mdx` render. Plain markdown is still the default for prose; reach for `.mdx` when a page genuinely benefits from an interactive component. Don't convert a page just for the sake of it. See "MDX components" below.
- **Static generation only.** Content is read from disk and parsed at *build time* (`generateStaticParams` / server components at build), never at runtime. This repo deploys to Vercel as a static/SSG site — don't add code that does `fs.readFile` on a live serverless request path.
- **Next.js App Router + TypeScript.** No Pages Router.
- **Content and code stay separate.** All tutorial content lives under `/content` at the repo root — never inside `/src`. Components live in `/src/components` and are referenced by name from MDX.
- **MDX content is executable.** Content files can import and run code at build time. This repo accepts pull requests from members, so review MDX diffs for anything that isn't presentation.

## Writing rules for content

These are the rules a page is judged against. They matter more than the plumbing in this file.

- **Write for someone who is stuck, not someone who is curious.** Every page should resolve a real problem the reader will hit — ideally naming the error message verbatim, so the page is what they find when they search for it.
- **Recommend one thing.** Where two tools exist (`pip` vs `uv`, `venv` vs `uv`), teach the mechanics of both but say plainly which to use. A beginner cannot weigh trade-offs they have never experienced.
- **No "this is out of scope" hedges.** If a page raises a question, it either answers it or links to where it is answered. Dead ends are where beginners quit.
- **Code first, prose second.** Short paragraphs, a runnable example, and a "Quick reference" table at the end of most pages.
- **Type it, don't read it.** Pages should tell the reader to run every example. Reading code and nodding is the most common way to learn nothing.
- **Link to the sibling page that continues the thought**, using absolute paths (`/tutorials/section/page`), never relative ones. `npm run check:content` fails on links that don't resolve.
- **Never claim a section is "being written"** without checking. The sequence above is the current state of the content — if a topic exists, link it; if it doesn't, say what it is and stop.

## Directory structure

```
/content                          # all tutorial content — arbitrary nesting depth allowed
  index.md                        # the /tutorials landing page — the curriculum overview
  /terminal-basics/               # order 2 — concepts common to every platform
    index.mdx                     # routes the reader to the right platform track
    what-is-a-terminal.mdx
    navigating-the-filesystem.mdx
    /unix/                        # order 7 — shell config, permissions, installing tools
    /windows/                     # order 8 — PowerShell, drives, env vars, WSL
  /virtual-environments/          # order 3
  /package-managers/              # order 4
  /version-control/               # order 5
  /first-project/                 # order 6 — clone, run, change, ship *this* site
  /python/                        # order 7 — language, practical subset only
  /ai-engineering/                # order 8 — the division's namesake

/scripts
  check-content.mjs               # frontmatter + link + MDX-compile checks

/src
  /app
    page.tsx                      # marketing landing page at /
    /tutorials/[...slug]/page.tsx # catch-all route — resolves any content path
    /tutorials/page.tsx           # the /tutorials root, renders content/index.md
    /tutorials/layout.tsx         # split-pane shell (tree + preview)
  /components
    FileTree.tsx                  # recursive, collapsible tree, highlights active route
    TutorialsLayoutClient.tsx     # sidebar drawer state + shell
    ContentRenderer.tsx           # renders .md HTML output OR compiled .mdx — both pipelines
    CodeEnhancer.tsx              # client-side pass adding copy buttons to every code block
    PageHeader.tsx                # shared title / badges / AI-prompt action for content pages
    CopyPromptButton.tsx          # "Copy prompt for AI to explain this" — serialises the page
    Callout.tsx                   # MDX: note / tip / warning / danger boxes
    CommandTabs.tsx               # MDX: per-platform command switcher
    CheckYourself.tsx             # MDX: collapsible self-check question
    FileSystemExplorer.tsx        # MDX: interactive directory tree + terminal
  /lib
    content.ts                    # walks /content, builds nav tree, parses frontmatter,
                                  # renders .md to HTML and compiles .mdx
    mdx-components.ts             # registry of components available to .mdx files
    ai-prompt.ts                  # rendered page → copyable "explain this to me" prompt

/public
```

The tree above is a sample, not an inventory — run `find content -type f` for the real list. Content is the bulk of this repo and it grows; the code under `/src` should stay small enough to read in one sitting.

## Routing / slug convention

File path maps 1:1 to URL: `content/terminal-basics/git-basics.md` → `/tutorials/terminal-basics/git-basics`. The extension is not part of the URL — `.md` and `.mdx` resolve identically. Filenames and folder names are kebab-case — no separate slug field needed.

Folder-only routes: if `index.md` (or `index.mdx`) exists in that folder, render it; otherwise show a lightweight "select a file" placeholder. Do not error.

## Frontmatter schema (required on every content file)

Identical for `.md` and `.mdx` — both are parsed with `gray-matter` before rendering.

```yaml
---
title: "What is a Terminal?"
category: "Terminal"
difficulty: "beginner"   # beginner | intermediate | advanced
updatedAt: "2026-09-21"
order: 1                 # optional — controls sidebar position among siblings; ascending, lower = earlier. Omit to sort alphabetically after ordered items.
---
```

A folder's sidebar position comes from the `order` in its own `index.md`, not from its children — that is how the top-level sequence above is expressed. `index.md` is never listed as a tree child; it is reachable through the folder's "View" link. `category` is set on every file for future grouping but is not read by any code yet.

Do not invent additional required fields without updating this file. `track` and `prereqs` have been proposed to express the sequence in the UI rather than only in prose; neither exists yet.

## Libraries to use

- `gray-matter` — frontmatter parsing (both formats)
- `remark` + `remark-rehype` + `rehype-stringify` — `.md` → HTML pipeline
- `next-mdx-remote` (RSC) — `.mdx` compilation, at build time only
- `rehype-pretty-code` (Shiki-based) — code block syntax highlighting
- `rehype-slug` + `rehype-autolink-headings` — heading anchors / per-page TOC
- `remark-gfm` — tables, strikethrough, task lists
- `Pagefind` — static search, added post-build (stretch goal, not part of MVP)
- Tailwind CSS + `@tailwindcss/typography` for rendered content styling

Do not introduce Contentlayer, Velite, Nextra, or any CMS/database library without explicit approval — this was a deliberate decision, not an oversight.

**Why `next-mdx-remote` and not `@next/mdx`:** this repo runs Turbopack, which cannot receive non-serializable plugin options — `rehype-pretty-code` needs a theme object, so `@next/mdx` would silently lose syntax highlighting. `next-mdx-remote` compiles in Node at build time, where JS plugin options work normally, and it keeps the existing catch-all route and `/content` layout intact. Do not swap it out.

## MDX components

Available globally in any `.mdx` file — no import needed.

| Component | Props | Use for |
|---|---|---|
| `<Callout>` | `variant`: `note` \| `tip` \| `warning` \| `danger`, `title` | Warnings that matter. Replaces bold-text paragraphs like **Never run `rm -rf`**. |
| `<CommandTabs>` | `label`, `mac`, `linux`, `windows`, `windowsNote` | Any command that differs per platform. Auto-selects the reader's OS. |
| `<CheckYourself>` | `question`; children = the answer | End-of-section recall. Deliberately unscored. |
| `<FileSystemExplorer>` | none | Interactive directory tree + terminal. Used on `navigating-the-filesystem` to show what `pwd`, `ls`, `cd` actually do. |
| `<ComputerSimulator />` | none | Schematic open/edit/save/power-loss exercise; no real device access. |
| `<ProgramStepper />` | none | Fixed program traces and a typo example; never executes source code. |
| `<LocalhostSimulator />` | none | Fixed request/response simulation; never uses the network. |
| `<Quiz>` | `title?`, `questionsJson`: literal JSON string encoding an array of IDs, prompt, options, answerId, explanation and optional reviewHref | Formative self-check with feedback and unlimited retries; no account or score storage. |
| `<WorkflowExplorer topic="wsl" />` | topic: wsl, dependencies or git (literal string) | Platform/workflow schematic with selectable stages. |
| `<ApiPlayground />` | none | Fixed method/path/body fixture and HTTP response; no network. |
| `<DatabaseExplorer />` | none | Temporary local CRUD with relational/document representations; no live database. |

The Phase 0 lessons are now integrated under content/computing-fundamentals on the implementation branch. The earlier preview is historical. Keep the actual curriculum in content/. Keep static worked examples and text-only alternatives.

`next-mdx-remote` v6 blocks JavaScript expressions in MDX by default, including array/object JSX attributes. Keep this protection enabled. Pass quiz data as a quoted JSON string (`questionsJson='[...]'`), never `questions={[...]}`. Escape ampersands and the enclosing quote with HTML entities; the component validates decoded JSON before grading. Run the MDX regression test in `scripts/phase0-mdx.test.mjs` alongside the content check.

### When to use `.mdx`

Use it when the page needs **state** — a switcher, a reveal, a score. If the page is prose plus code blocks, plain `.md` is correct and should stay that way.

Note that raw HTML in `.md` files also works (`allowDangerousHtml` is on), so a one-off `<details>` block does not justify converting a file. Convert when you want a component.

### Adding a component

1. Write it in `/src/components/`, Tailwind classes only, no new dependencies.
2. If it needs state or event handlers, mark it `'use client'`.
3. Register it in `/src/lib/mdx-components.ts`.
4. Add a row to the table above.

Components must be dark-mode aware — the site follows `prefers-color-scheme`, so use `dark:` variants rather than hardcoding colours.

## UI behavior notes

- Tree state (expand/collapse) is local `useState` per node — no tree library needed at this scale.
- Active file is highlighted using `usePathname()` compared against each node's route.
- Clicking a folder toggles expand/collapse; it does not navigate unless it has an `index.md`.
- Mobile: sidebar should collapse into a drawer/toggle rather than permanently splitting the screen.

## Content checks — run before committing content

```bash
npm run check:content
```

Three checks, catching three different failure classes:

| Check | Catches |
|---|---|
| Frontmatter | Missing required fields, invalid `difficulty` |
| Links | An internal `/tutorials/...` link pointing at a page that doesn't exist |
| MDX compile | A `.mdx` file that doesn't parse |

**The MDX check is the important one.** `getMarkdownContent` catches compile errors and returns `null`, which the route turns into a 404 — so a broken `.mdx` file produces **no build failure and no error in the page**, just a dead route. Frontmatter and link checks cannot see this. It only surfaces at runtime, which means it would surface in production.

Common causes: an unescaped `"` inside a JSX attribute (`question="... "key": ..."`), a `%` after a stray quote, or a component whose closing tag was never written.

Escaping inside MDX attributes:

- Use `&quot;` for double quotes inside a `question="..."` value
- Prefer `&gt;` and `&lt;` for angle brackets
- Avoid backslashes — JSX attribute strings process escape sequences, so `C:\tools` becomes a tab character. Write `C:/tools` or restructure the sentence.

## Workflow

Work through `TASKS.md` in order, top to bottom. Mark items done as you complete them. Stop and ask before making an architectural decision that isn't already specified above.

Before committing any content change, run `npm run check:content`. It takes a few seconds and catches the silent 404 class of failure that nothing else will.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
