# find-sh — Sources and Reference Register

**Status:** Initial verified reference register; maintained with the curriculum specification  
**Reviewed:** 2026-12-09; implementation references added 2026-12-13  
**Companions:** [Curriculum Revision Specification](CURRICULUM_REVISION.md) · [Learning Experience Plan](LEARNING_EXPERIENCE_PLAN.md)

This register records authoritative sources checked through official publisher pages or official-domain search results on the review date. It is a curated starting point for authoring, not an exhaustive bibliography or a claim that every future code example has been tested. Educational sources guide lesson scope; maintainer documentation establishes tool behavior; standards and evidence-based guidance inform implementation and teaching. Official documentation can change.

## Source policy

- Use stable direct publisher URLs; prefer language/project maintainers, recognized educational institutions, standards bodies and official platform documentation over personal blogs or generated summaries.
- Distinguish an official tutorial, a normative standard, an archived educational source and a vendor-specific guide. A vendor example is not a requirement to purchase or adopt its service.
- Each substantive lesson should end with **References & Further Reading**, linking only the specific relevant sources. Use the IDs below in planning and review. Add new sources when an actual lesson needs them, not just to increase the bibliography.
- Explain concepts in original beginner-friendly language. Do not copy complete lessons, source graphics, videos or code without checking their licenses and attribution requirements. Prefer original diagrams and fixtures.
- Check installation commands, supported versions and examples on the target OS before publication. Recheck versioned documentation, safety advice, prices and quotas before release. The review date records source lookup, not real-machine testing.
- No external resource is mandatory to complete a required lesson; summarize the essential concept locally and link further reading. Use fictional data and no paid accounts for required assessments.
- If a source becomes unavailable, record the issue and replace it with a relevant verified publisher page. Do not invent links.

## Computing fundamentals (Phase 0)

| ID | Publisher / source | Type | Supports |
| --- | --- | --- | --- |
| CF01 | [Harvard University, CS50 — Week 0: Scratch](https://cs50.harvard.edu/x/weeks/0/) | Educational | 0.1, 0.3: data representation, input/output, algorithms, variables, conditionals and loops; select only the introductory mental models. |
| CF02 | [Code.org — Educational videos: How Computers Work / How the Internet Works](https://code.org/en-US/resources/videos) | Educational | 0.1–0.4: CPU, memory, I/O, hardware, software, OS and network concepts. Link to short videos as optional enrichment; no video dependency. |
| CF03 | [Raspberry Pi Foundation — The Computing Curriculum](https://www.raspberrypi.org/curriculum/) | Educational | Age-appropriate sequencing and task-based computing education. |
| CF04 | [Raspberry Pi Foundation — GCSE Computer Systems (archived)](https://www.raspberrypi.org/curriculum/archived/key-stage-4/computer-systems) | Educational (archived) | 0.1–0.3: system software, CPU, main memory and storage; use as scope guidance, not a full required course. Skip assembly and logic gates. |
| CF05 | [MDN Web Docs — How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works) | Technical learning guide | 0.4, C1, S2, S3, A3: client/server, URL, network, DNS and HTTP. Save protocol details for specialization. |

## Development environment, terminal, projects and contribution (F1–F5, C1–C2)

| ID | Publisher / source | Type | Supports |
| --- | --- | --- | --- |
| EN01 | [Microsoft Learn — Install WSL](https://learn.microsoft.com/windows/wsl/install) | Maintainer documentation | F1: prerequisites, administrator installation, Ubuntu and WSL version checks. |
| EN02 | [Microsoft Learn — Set up a WSL development environment](https://learn.microsoft.com/en-us/windows/wsl/setup/environment) | Maintainer documentation | F1: Linux credentials, tool locations, filesystem performance, Git and editor integration. |
| EN03 | [Microsoft — VS Code: Developing in WSL](https://code.visualstudio.com/docs/remote/wsl) | Maintainer documentation | F1: WSL extension, remote environment and editor terminal. |
| EN04 | [Canonical — The Linux command line for beginners](https://ubuntu.com/tutorials/command-line-for-beginners) | Maintainer tutorial (superseded; follow publisher's replacement for current setup) | F2: file navigation, arguments, permissions and safe administrator use; recheck current Ubuntu documentation before authoring commands. |
| EN05 | [Git project — Pro Git: About Version Control](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control) | Project-maintained book | F4: version history and the Git mental model; follow linked chapters for basic commands, branching and remotes. |
| EN06 | [GitHub Docs — Hello World](https://docs.github.com/en/get-started/using-github/hello-world) | Maintainer tutorial | F4, C2: repositories, commits, branches and PRs. |
| EN07 | [Node.js — Introduction to Node.js](https://nodejs.org/learn/getting-started/introduction-to-nodejs) | Maintainer tutorial | F3, C1, S1: runtime versus browser; link to Node/npm and debugging guides. |
| EN08 | [npm Docs — npm ci (v11)](https://docs.npmjs.com/cli/v11/commands/npm-ci/) | Maintainer documentation | F3, C1, S4: reproducible clean install from an existing lockfile; verify the learner's actual npm version. |
| EN09 | [Astral — uv: Working on projects](https://docs.astral.sh/uv/guides/projects/) | Maintainer documentation | F3 (conceptual), A1/A2: project environment, pyproject.toml, uv.lock and running commands. |
| EN10 | [GitHub Docs — Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) | Maintainer security guidance | F3, F4, C2: prevent committing secrets, revoke/rotate exposed credentials first; history rewriting is mentor-assisted recovery, not a beginner exercise. |

| EN11 | [Microsoft — Node.js on WSL 2](https://learn.microsoft.com/en-us/windows/nodejs/setup-on-wsl2) | Maintainer documentation | F1: install Node and npm in the Linux environment. |
| EN12 | [Node.js — Downloads](https://nodejs.org/en/download/) | Maintainer documentation | F1: choose a supported runtime for the machine. |
| EN13 | [VS Code — Getting Started](https://code.visualstudio.com/docs/getstarted/getting-started) | Maintainer documentation | F1: editor, workspace and terminal. |

## Software and web engineering (S1–S5)

| ID | Publisher / source | Type | Supports |
| --- | --- | --- | --- |
| WEB01 | [MDN Web Docs — Core learning modules](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core) | Technical learning guide | S1–S3: HTML, CSS, JavaScript, events, accessibility and web fundamentals. Common material before framework selection. |
| WEB02 | [TypeScript — Handbook](https://www.typescriptlang.org/docs/handbook/intro) | Maintainer documentation | S1/S4: type checking and everyday types. Start with JavaScript first. |
| WEB03 | [MDN Web Docs — Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) | Technical learning guide | S3, A3: request/response, methods, status and headers; use fictional fixtures for simulation. |
| WEB04 | [Svelte project — Svelte interactive tutorial](https://svelte.dev/tutorial/svelte/welcome-to-svelte) | Maintainer tutorial | S4a: components, state, events and Svelte syntax. |
| WEB05 | [Svelte project — SvelteKit Introduction](https://svelte.dev/docs/kit/introduction) | Maintainer documentation | S4a: Svelte versus SvelteKit, routing, client/server roles and Vite integration. |
| WEB06 | [Vite project — Getting Started](https://vite.dev/guide/) | Maintainer documentation | S4b: dev server, React/TypeScript template, build and static hosting. Vite is a build tool, not a UI framework or backend. |
| WEB07 | [React project — Quick Start](https://react.dev/learn) | Maintainer tutorial | S4b/S4c: JSX, components, state and events; shared by React-based options. |
| WEB08 | [Next.js — Learn Next.js](https://nextjs.org/learn) | Maintainer tutorial | S4c: React foundations, App Router dashboard course; use only relevant chapters, not a second complete curriculum. |
| WEB09 | [SQLite project — Appropriate Uses for SQLite](https://sqlite.org/whentouse.html) | Maintainer documentation | S3 database fundamentals: distinguish local embedded storage from client/server persistence; production stack remains project-specific. |
| WEB10 | [SQLite project — SQLite In 5 Minutes Or Less](https://www.sqlite.org/quickstart.html) | Maintainer tutorial | S3: optional local SQL exercise, no database server or hosted account required. |
| WEB11 | [PostgreSQL — The SQL Language tutorial](https://www.postgresql.org/docs/current/tutorial-sql.html) | Maintainer tutorial | S3: relational tables, basic SQL queries, inserting/updating/deleting records and joins. |
| WEB12 | [MongoDB — Data Modeling in MongoDB](https://www.mongodb.com/docs/manual/data-modeling/) | Maintainer documentation | S3: document collections, flexible schemas, embedded or referenced relationships and schema validation. |
| WEB13 | [MongoDB — MongoDB CRUD Operations](https://www.mongodb.com/docs/manual/crud/) | Maintainer documentation | S3: document creation, queries, updates and deletion; source for the simulated document exercise. |
| WEB14 | [MongoDB — What Is NoSQL?](https://www.mongodb.com/resources/basics/databases/nosql-explained) | Vendor educational guide | S3: overview of document, key-value, wide-column and graph models. Use for taxonomy, not vendor performance comparisons. |

| WEB15 | [MDN — Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) | Technical reference | S3: response.ok, JSON and asynchronous error handling. |
| WEB16 | [SvelteKit — Creating a project](https://svelte.dev/docs/kit/creating-a-project) | Maintainer documentation | S4a: sv CLI, TypeScript, minimal scaffold. |
| WEB17 | [SvelteKit — Project structure](https://svelte.dev/docs/kit/project-structure) | Maintainer documentation | S4a: routes and static assets. |
| WEB18 | [Svelte — State](https://svelte.dev/docs/svelte/%24state) | Maintainer documentation | S4a: reactive component state. |
| WEB19 | [Next.js — Installation](https://nextjs.org/docs/app/getting-started/installation) | Maintainer documentation | S4c: create-next-app, App Router and prerequisites. |
| WEB20 | [Node.js 22.13 — SQLite](https://nodejs.org/download/release/v22.13.0/docs/api/sqlite.html) | Versioned maintainer documentation | Optional local backend: DatabaseSync and parameterized statements. |
| WEB21 | [Vite — Server proxy](https://vite.dev/config/server-options#server-proxy) | Maintainer documentation | Local development proxy for Vite/SvelteKit. |
| WEB22 | [Next.js — Rewrites](https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites) | Maintainer documentation | Local development rewrite to the separate API. |

## Python and applied AI (A1–A5)

| ID | Publisher / source | Type | Supports |
| --- | --- | --- | --- |
| AI01 | [Python Software Foundation — The Python Tutorial](https://docs.python.org/3/tutorial/) | Maintainer documentation | A1/A2: language behavior, collections, functions, files, exceptions. The tutorial assumes some programming experience; rewrite for absolute beginners. |
| AI02 | [Requests project — Quickstart](https://docs.python-requests.org/en/latest/user/quickstart/) | Maintainer documentation | A3: HTTP requests, JSON, status codes, timeout/error handling; optional library choice for exercises. |
| AI03 | [OpenAI — Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs) | Provider documentation | A4: schema-constrained examples, validation and error handling. One optional provider example, not a required paid service. |
| AI04 | [OpenAI — Production best practices](https://developers.openai.com/api/docs/guides/production-best-practices) | Provider documentation | A3–A5: secret handling, deployment and usage/cost considerations. Keep keys server-side; do not publish them to the browser. |
| AI05 | [OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) | Provider documentation | A5: task-specific examples, expected outputs, checks and human review. Use local fixtures; no paid evaluation API required. |

## Teaching, assessment and site implementation

| ID | Publisher / source | Type | Supports |
| --- | --- | --- | --- |
| LX01 | [U.S. Department of Education, Institute of Education Sciences — Organizing Instruction and Study to Improve Student Learning (2007)](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) | Evidence-based education practice guide | Worked examples, graphics with explanations, concrete/abstract representations, retrieval quizzes and spaced review. Does not prescribe our specific quiz length or threshold. |
| LX02 | [Next.js — Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) | Maintainer documentation | Client state, event handlers, browser APIs and limiting client bundles. |
| LX03 | [Next.js — Lazy Loading](https://nextjs.org/docs/app/guides/lazy-loading) | Maintainer documentation | Load heavier interactive components on demand; measure actual route bundles. |
| LX04 | [Next.js — Static Exports](https://nextjs.org/docs/app/guides/static-exports) | Maintainer documentation | Static-hosting capabilities/limitations; reference only, not authorization to change current deployment configuration. |
| LX05 | [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) | Web standard | Text alternatives, keyboard controls, contrast, focus, status feedback and target sizes; target relevant AA criteria and test them. |
| LX06 | [MDN Web Docs — Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) | Technical reference | Optional browser-local progress; storage may be unavailable or cleared. |
| LX07 | [MDN Web Docs — prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion) | Technical reference | Reduce motion in diagrams and simulations. |
| LX08 | [Vercel — Hobby Plan](https://vercel.com/docs/plans/hobby) | Platform documentation | Current plan allowances, limits and eligibility; do not assume the club qualifies. |
| LX09 | [Vercel — Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines) | Platform documentation | Transfer and build guidelines, fair use and hosting restrictions. |
| LX10 | [Vercel — Account Plans](https://vercel.com/docs/plans) | Platform documentation | Compare plan-specific capabilities and allowances; verify dashboard and policy before release. |

## Cross-reference and open items

- Phase 0: CF01–CF05. Engineering foundation and first contribution: EN01–EN10, CF05 and LX01.
- Shared web learning: WEB01–WEB03, EN07–EN08. SvelteKit path: WEB04–WEB05; React + Vite path: WEB06–WEB07; Next.js path: WEB07–WEB08, LX02. Database fundamentals: WEB09–WEB14 (checked 2026-12-09); SQL-first local practice and document-model comparison, not a requirement to deploy both engines.
- Python / AI: EN09, AI01–AI05, WEB03 and EN10. Provider-neutral concepts and fixture-based exercises come before provider examples.
- Assessment, accessibility, client-side interactivity and hosting: LX01–LX10.
- Before publishing specific macOS/PowerShell setup, terminal and editor troubleshooting, additional provider examples or database lessons, verify exact platform/version references and add the corresponding links. SQLite is the suggested local SQL learning tool; PostgreSQL and MongoDB are illustrative relational and document database examples. The production database/backend stack remains project-specific.
- The completed Deep Research report was not available in this chat. This register was compiled independently from the retrieved official pages, rather than claiming to reproduce that report.

## Internal sources

- [AGENTS.md](../AGENTS.md): current architecture and authoring rules.
- [TASKS.md](../TASKS.md): current project roadmap.
- [README.md](../README.md): project purpose and setup.
- [Current curriculum](../content/index.md): baseline content and sequence.
- [Existing WSL lesson](../content/terminal-basics/windows/wsl.mdx): reuse and correct where necessary.
- [Existing first project](../content/first-project/index.md): preserve the early contribution exercise.
