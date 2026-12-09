# find-sh — Curriculum Revision Specification (v3)

**Status:** Proposed — review before implementation  
**Date:** 2026-12-09 (revision 3.2)  
**Companions:** [Learning Experience Plan](LEARNING_EXPERIENCE_PLAN.md) · [Official Sources](SOURCES.md)  
**Audience:** Ingenium Society Software & AI Engineering division  
**Scope:** Curriculum, content organization, learning outcomes and migration.  
**Implementation status:** Not implemented. This document is a proposal, not a description of the current website.

## 1. Purpose

find-sh exists to help high-school members become independent software builders. The current curriculum provides substantial learning material, but its linear sequence asks beginners to study too much tooling and language-specific material before they can produce meaningful work.

The revised curriculum should answer a practical question: **What is the minimum a member needs to know to start building, debugging and collaborating on a real project?**

The goal is not to teach every language, framework or developer tool. The goal is to establish a common engineering workflow, give learners an early success, and help them acquire additional skills as their projects require them.

### Design principles

- Establish a minimal mental model of computers before expecting coding fluency; then build early and explain concepts through concrete tasks.
- Use visual explanations, prediction, interaction, immediate feedback and real-world practice. See the [Learning Experience Plan](LEARNING_EXPERIENCE_PLAN.md).
- Teach one common engineering workflow and shared web fundamentals before offering three bounded stack choices.
- Distinguish required lessons from optional reference material.
- Give every module a concrete artifact or demonstrable outcome.
- Allow learners to skip lessons when they can demonstrate the outcome.
- Support independent learning during holidays and mentoring during club sessions.
- Keep the existing content-as-code, practical, beginner-friendly philosophy.

### Non-goals

- Turning find-sh into a complete computer science, web development or ML degree course.
- Requiring every member to learn both Python and TypeScript.
- Replacing the current frontend, Markdown/MDX architecture, deployment or styling.
- Introducing a database, authentication, paid course platform, progress tracking backend or AI API requirement.
- Deleting existing valuable learning materials merely to make the required path shorter.

## 2. Current baseline

The current website, as documented in `AGENTS.md`, `TASKS.md` and `content/index.md`, contains seven sequenced sections: Terminal Basics, Virtual Environments, Package Managers, Version Control, First Project, Python and AI Engineering. There are separate Unix and Windows terminal tracks, including an existing WSL tutorial.

The 2026-11-15 documentation refresh reports 55 content files, 64 routes and 169 validated links. These counts are a historical validation baseline, not a new test run for this proposal.

The site uses Next.js App Router, TypeScript, static generation, Markdown and MDX, and a file-explorer-style navigation tree generated from `/content`. This architecture remains in place.

## 3. Proposed learning journey

```text
START
  |
  v
Phase 0: how computers and programs work
  |
  v
Foundation: one shared engineering workflow
  |
  v
First contribution: clone -> run -> edit -> verify -> pull request
  |
  +-------------------------------+
  |                               |
  v                               v
Software / Web Engineering      Python / Applied AI Engineering
  |                               |
  +-------------------------------+
                  |
                  v
Independent or club project
Design -> Build -> Test -> Document -> Share
```

Computing fundamentals (Phase 0), engineering foundations and first contribution are the default onboarding path for all members. Afterward a learner chooses a specialization or a suitable project-specific learning path. Neither specialization is a prerequisite for the other. **Initial rollout priority: web development.** After the common path, direct most mentoring and new curriculum development toward the software/web track; retain the existing Python and applied AI lessons as optional reference/elective material for interested or experienced members. AI-assisted development remains optional throughout. Expand the AI track after the web pilot; do not change the division name.

A member joining an existing club project may take the relevant lessons in parallel with contribution work. The reference library is available at any time.

### Target size and pacing

The required path should consist of approximately **16 short lessons: four computing fundamentals, ten engineering foundations and two first-contribution lessons**, plus only the operating-system setup relevant to the learner. Learners who demonstrate an outcome may skip its lesson. This is a proposed content budget, not a fixed limit: split or combine pages where clarity warrants it.

Each lesson should have one main task, usually achievable in 15–40 minutes after setup. Installation or access issues can take longer. Members need not advance together or finish the entire library before starting a project.

## 3.1 Phase 0 — Computing Fundamentals (required)

Assume no coding experience and no technical vocabulary. Before installing tools, learners need a small, usable mental model of what their computer does. These four lessons establish that model without creating a full computer science prerequisite.

| ID | Lesson | Essential concepts | Observable outcome |
| --- | --- | --- | --- |
| 0.1 | What is a computer? | Input/output, CPU, RAM, persistent storage, hardware vs software, bits/bytes as units of information | Identify these components on a real device; predict what happens to saved and unsaved work after power loss, accounting for autosave |
| 0.2 | What is an operating system? | OS vs application, files and folders, stored programs vs running processes, GUI vs CLI | Locate and open a file; identify the OS and observe a running application; explain file vs process |
| 0.3 | How does code become a program? | Instructions, source code, runtime/compiler/interpreter as conceptual roles, values, input/output, state and errors | Step through a tiny curated program, predict output, explain and correct a simple error |
| 0.4 | How computers communicate | Network vs internet vs web, client/server, URL, request/response, localhost and port at a conceptual level | Trace a browser request; predict what changes when a local server starts or stops |

Use a schematic computer simulator, curated program stepper, existing filesystem explorer and localhost simulator as the initial interactive experiences. Each lesson must still work as text plus a diagram or worked example. Label models as simplified; do not execute arbitrary code. Teach binary conversion, logic gates, CPU internals, assembly, detailed networking and OS internals only as optional references or later project needs. Actual shell commands start in F1/F2; HTTP details belong in S3/A3.

**Phase 0 checkpoint:** Explain in plain language where a file lives, how a running program uses memory, what an OS does and why a browser needs a reachable server. Demonstrate the concepts using a real device or mentor-approved equivalent. Use a short post-module quiz with explanatory feedback, but do not gate navigation on quiz scores.

Sources: CF01–CF05 and LX01 in [SOURCES.md](SOURCES.md). The [Learning Experience Plan](LEARNING_EXPERIENCE_PLAN.md) defines assessment and simulator implementation details.

## 4. Phase A — Engineering Foundations (required)

| Module | Required learning | Evidence of completion |
| --- | --- | --- |
| F1. Development environment | Editor, terminal, project folder, platform setup, verify required tools | Open a project folder in an editor and run a command in the integrated terminal |
| F2. Terminal essentials | Current directory, paths, listing and editing files, running commands, flags, reading errors | Navigate to a scratch project, create a file, run a command and resolve a deliberate error |
| F3. Project fundamentals | Source files, README, runtime, library vs framework, dependencies, package manifest and lockfile, environment variables and secrets | Explain a sample project's structure, install its dependencies and run its documented command |
| F4. Git & GitHub | Local vs remote repositories, clone, status, diff, add, commit, branch, pull, push, PR, basic safe recovery | Create a branch and commit, inspect the diff, and prepare a change for review |
| F5. Engineering workflow | Break a problem into tasks, read docs, reproduce and isolate bugs, verify changes, document and use AI responsibly | Diagnose a small bug, make a targeted fix, verify it and explain the reasoning |

### Required lesson outline

| ID | Lesson | Scope |
| --- | --- | --- |
| F1.1 | Your development environment | VS Code as default; editor vs IDE; open folders, files and terminal |
| F1.2 | Set up your machine | Choose Windows/WSL, macOS or Linux; install and verify the minimum tools |
| F2.1 | Navigate and work with files | `pwd`, `ls`, `cd`, relative/absolute paths, create/move/copy files in a sandbox |
| F2.2 | Run commands and read errors | Arguments, flags, help, exit/stop, missing commands and wrong directories |
| F3.1 | What makes a software project work? | Source, runtime, libraries, frameworks, README, project scripts |
| F3.2 | Dependencies and configuration | Install vs run, manifest vs lockfile, project-local dependencies, PATH at a practical level, secret handling |
| F4.1 | Track a change with Git | Clone, branch, status, diff, stage, commit |
| F4.2 | Collaborate with GitHub | Pull/push, fork if needed, PR, review, safe undo; basic merge-conflict awareness |
| F5.1 | Debug like an engineer | Reproduce, read the error, isolate, change one thing, verify |
| F5.2 | Work with documentation and AI | Read project instructions, search official docs, use AI to explain and review, test rather than trust |

Detailed shell customization, pipes, advanced permissions, semantic versioning, interpreter management and complex Git history operations are reference topics. They are not prerequisites for the first project.

F3 should explain isolation once, using a concrete example. Do not make learners set up Python and JavaScript environments in the same lesson. Introduce the specific commands when the relevant project or specialization uses them.

## 5. Platform onboarding — Windows, macOS and Linux

Windows Subsystem for Linux (WSL) is part of required onboarding **for Windows learners choosing the recommended workflow**, rather than an advanced terminal chapter. Learners follow one platform path; they do not need to read all three.

| Platform | Default development environment | Notes |
| --- | --- | --- |
| Windows | WSL 2 + Ubuntu, VS Code with WSL extension | Run development commands and install project tools inside WSL |
| macOS | Native terminal, default Zsh or Bash, VS Code | Homebrew may simplify installation; do not require shell customization |
| Linux | Native terminal, existing Bash/Zsh shell, VS Code | Use the distribution's appropriate package manager; Ubuntu instructions may be the primary example |

### 5.1 Windows / WSL setup guide

Rework the existing `content/terminal-basics/windows/wsl.mdx` as the onboarding entry point or link to it from the new guide. The minimum Windows path covers:

1. What WSL is: Linux running alongside Windows; WSL 2 does not require replacing Windows or dual-booting.
2. Check compatibility, administrator permission and virtualization requirements; explain that managed school devices may require IT approval.
3. Install Ubuntu with WSL 2 using Microsoft's current installation guidance, restart if prompted and create a Linux user account.
4. Verify the distribution and WSL version with `wsl --list --verbose`. Distinguish a PowerShell prompt from a Linux prompt.
5. Explain Linux home paths versus Windows drives; keep Linux-based projects in `~/projects`, not `/mnt/c/`, for file-intensive Linux tooling.
6. Install the WSL extension in Windows VS Code; open the Linux project from WSL using `code .` and confirm the editor's terminal runs in the intended environment.
7. Install Git and the runtime required by the first contribution **inside WSL**. Check their paths and versions. Introduce Python/uv only when the learner selects the Python track.
8. Troubleshoot unavailable virtualization, installation failures, incorrect working directory, PATH conflicts, Windows vs Linux binaries, permissions and line endings.

The quick start may be a single short guide with linked troubleshooting pages rather than five mandatory reading pages. Never require a learner to follow insecure workarounds or bypass administrator restrictions. Avoid routine `sudo` for editing projects or installing project dependencies.

Use official references during implementation:
- [Microsoft: Install WSL](https://learn.microsoft.com/en-us/windows/wsl/install)
- [Microsoft: Set up a WSL development environment](https://learn.microsoft.com/en-us/windows/wsl/setup/environment)
- [VS Code: Develop in WSL](https://code.visualstudio.com/docs/remote/wsl)

### 5.2 Windows fallback

WSL is recommended, not an eligibility requirement for club membership. Members whose devices cannot run it may follow a native Windows/PowerShell setup with equivalent Git and Node.js tooling, or a mentor-approved lab environment. Provide platform-specific commands for the required path where the syntax differs. A browser-based environment is an optional fallback, subject to available accounts and school policies.

### 5.3 Recommended toolchain

| Purpose | Default | When needed |
| --- | --- | --- |
| Code editor | VS Code | Onboarding |
| Shell | Bash or Zsh; WSL Bash on Windows | Onboarding |
| Collaboration | Git and GitHub | Onboarding |
| JavaScript runtime and packages | Node.js supported by the project, npm | First contribution and web track |
| Python tooling | Python and uv | Python / AI track |
| AI assistance | Any approved AI assistant, or no AI | Optional throughout |

Prefer the project's documented supported runtime version to an arbitrary newest version. Use `npm ci` for a clean installation of an existing compatible npm lockfile; use `npm install` when deliberately changing dependencies. Avoid introducing pnpm, Bun, multiple Python environment tools, Docker, Neovim or tmux as compulsory setup.

**Onboarding checkpoint:** learner can open an editor, reach their projects folder, run Git and Node/npm version checks in the correct shell, and explain which environment the commands run in.

## 6. Phase B — First Contribution (required)

Keep the existing find-sh contribution project. It gives a new member an immediate reason to use the tools without requiring JavaScript or React knowledge.

### C1 — Run and understand the project

- Clone or fork/clone the repository using the documented access workflow.
- Identify `README.md`, `content/`, `package.json` and the lockfile.
- Install dependencies from the lockfile and start the local server.
- Open the local site, modify a small Markdown example and observe the result.
- Stop and restart the server; recover from one deliberately introduced, harmless error.

### C2 — Ship a meaningful contribution

- Choose a real documentation improvement, such as clarifying a confusing instruction or fixing a broken link.
- Create a branch before committing; review the diff and avoid committing secrets or generated files.
- Run `npm run check:content` and other checks appropriate to the change.
- Commit and push to the correct remote; open a pull request using a fork if the member lacks write access.
- Explain the change, provide verification evidence, and respond to mentor feedback.

A PR can satisfy the learning outcome even if merge is pending. A practice repository or mentor-supervised alternative may be used when account/access limitations prevent contributing directly.

**Contributor checkpoint:** learner can run a real project and submit a reviewable, verified change with an explanation of what changed and why.

## 7. Phase C — Choose one specialization

The tracks below are proposed initial defaults. They are not two more compulsory linear curricula. Learners may choose a project first and use the modules as a roadmap. Each module should have a small working example; one coherent project can accumulate features across the track.

### Track S — Software / Web Engineering

| ID | Module | Minimum scope | Practical output |
| --- | --- | --- | --- |
| S1 | Programming fundamentals | JavaScript values, functions, conditions, loops, arrays/objects; introduce TypeScript types once useful | Simple task manager or utility |
| S2 | Web fundamentals | HTML, CSS, basic DOM and events; browser vs server; frontend/backend/database roles | Interactive webpage |
| S3 | APIs and data | HTTP requests/responses, methods, status codes, JSON, fetch, async/await, error states; two short database fundamentals lessons (SQL and NoSQL) | Small API-powered dashboard and a basic data-model/CRUD exercise |
| S4 | Framework and application development | Choose one of three recommended stacks; components, state, events, routing where applicable, API consumption, persistence and validation as needed | Small working app, with backend integration when relevant |
| S5 | Test and ship | Test main user flows, document setup, deploy or demonstrate locally | Working app with README and reproducible setup |

#### Three recommended web development stacks

Teach the common concepts in S1–S3 only once: HTML, CSS, JavaScript fundamentals, TypeScript basics, DOM, browser/server/database architecture, HTTP and JSON. Then offer three compact S4 quick-start guides. Members choose **one**, not all three. SvelteKit is the suggested general beginner default; Next.js is the natural option for members contributing to the find-sh application itself. React + Vite is the frontend-focused option.

| Path | Recommended for | Scope and limitations |
| --- | --- | --- |
| S4a — Svelte + SvelteKit | Beginners and general web/full-stack projects | Svelte UI, SvelteKit routing and server functionality when needed; SvelteKit uses Vite internally |
| S4b — React + Vite | Interactive frontend projects and learning React | React components, JSX/TSX, state and events; Vite is a development/build tool, not a UI framework or backend. Use a fixture or existing API initially; a separate backend is needed for server logic |
| S4c — React + Next.js | Full-stack applications and contributors to find-sh | App Router, React, routing and client/server boundaries; introduce server capabilities only when needed. Static hosting has feature limitations |

Every guide uses the same small task (e.g. a fictional club task board): scaffold with the official tool, inspect project structure, make a component, update state from an event, fetch/display fixture data, handle loading/error states and build the application. Add a short routing example for SvelteKit/Next.js and link official documentation for routing options in React + Vite rather than mandating another library. Reuse the React fundamentals between S4b and S4c. Do not maintain three copies of S1–S3 or teach every rendering strategy in the core.

#### Database fundamentals (within S3; two short lessons)

Teach the database concepts once before the three framework quick-starts. Use the same fictional house-points or club task data in both lessons; no real student records. Suggested scope: two 20–30 minute lessons, not a new compulsory foundation module.

| Lesson | Essential concepts | Practical outcome |
| --- | --- | --- |
| S3.DB1 — Relational databases and SQL | Why persistent data matters; database versus a JSON file or browser-local state; tables, rows, columns, schema, primary and foreign keys; CRUD using INSERT, SELECT with WHERE, UPDATE and DELETE; one visual JOIN example | Create/read/update/delete a fictional record, filter results, and explain how two tables relate |
| S3.DB2 — NoSQL and choosing a data model | NoSQL is a family of non-relational models, not one query language; document collections and JSON-like records (MongoDB example), flexible schema and validation; mention key-value, graph and wide-column models briefly; compare embedding and references | Represent the same fictional data as documents, perform simulated CRUD and explain which model fits a stated project and why |

SQL is a query language, not a database product. SQL-first practice is the recommended beginner default: start with SQLite in a local scratch database or a guided simulation (no account/server required). PostgreSQL is an example of a relational server database for later full-stack projects. MongoDB is an example document database; learners do not need to install it or create a cloud account. SQL and NoSQL both support structured data and relationships; NoSQL does not mean no schema or no validation. Avoid claims that either is always faster, simpler or more scalable.

Show the flow browser -> API/backend -> database -> response. In a browser-only project, simulated or local data is enough for the first exercise, but localStorage is not shared server-side persistence. For full-stack projects, use server-side validation and authorization, parameterized SQL queries, restricted database permissions and environment variables for credentials. Never expose database credentials in frontend code or execute arbitrary learner queries against a shared/live database. Use a disposable practice dataset and a reset action. Avoid ORMs, migrations, indexes, normalization beyond basic relationships, distributed systems and advanced SQL in the introductory lessons.

Learners choosing full-stack projects can extend the task-board exercise with an API and appropriate persistence. The exact production backend/database and hosting remain project-specific mentor/owner decisions. These lessons teach database literacy; **find-sh itself remains database-free and statically generated.**

Sources: WEB01–WEB14, EN07–EN08 and LX02 in [SOURCES.md](SOURCES.md). These are member project choices; find-sh itself remains on its existing Next.js stack.

Illustrative capstone: a club task tracker, event board or small house-points prototype using fictional data. Do not require access to real student records or a paid hosting service.

### Track A — Python / Applied AI Engineering

| ID | Module | Minimum scope | Practical output |
| --- | --- | --- | --- |
| A1 | Python fundamentals | Values, conditions, loops, functions, lists, dicts and running scripts with uv | Small standalone Python program |
| A2 | Automation and data | Files, JSON, project dependencies, exceptions, useful scripts | Script that transforms a file or produces a report |
| A3 | General APIs | HTTP, JSON, timeouts, failures, authentication and API keys | Program calling a safe public API or fixture |
| A4 | Applied AI | Model capabilities and limitations, prompting, structured output, validation and cost awareness | Small AI-assisted utility with a mockable model interface |
| A5 | Reliability and shipping | Test cases, evaluate outputs against examples, handle failures, document usage | Tested AI/automation tool |

Keep the existing practical Python and AI lessons. Re-sequence them so general API concepts precede model APIs. Teach one example provider at a time and make the interface replaceable. No paid API key is required; use supplied JSON fixtures or mocked responses so everyone can complete exercises. Advanced streaming, embeddings, RAG, agents, fine-tuning and ML training are electives, not core outcomes. AI cannot replace verifying code, checking data or understanding the project's behavior.

Illustrative capstone: a tool that converts fictional club meeting notes into structured tasks, validates the resulting fields, and handles invalid outputs.

## 8. Phase D — Project-based progression

An independent or team project is the primary evidence of learning, not page views.

| Checkpoint | Evidence |
| --- | --- |
| Computing literacy | Explains hardware, OS, files/processes, program execution and simple client/server behavior |
| Foundation | Working development environment, command fluency and basic debugging |
| Contributor | A reviewed or reviewable PR with verification and an explanation |
| Developer | A small program/application that solves a defined problem and can be run independently |
| Engineer | A tested project with clear problem, design, implementation, documented setup and known limitations |
| Collaborator | Meaningful contribution to a team project with communication and review evidence |

The last two checkpoints can overlap: members do not need to wait until they are advanced developers to collaborate. Mentors may check these outcomes in short demos or by reviewing repository artifacts. Record official competency evidence using existing club processes. Optional browser-local learning progress is not an official club record; no accounts, synchronization or backend.

### Assessment and interaction

Use unscored in-lesson knowledge checks (one or two questions), a post-module quiz (about five to eight scenario-based items, feedback and unlimited retries), and one practical checkpoint. A proposed non-blocking mastery target is 80% (round required correct answers upward); no quiz score substitutes for a demonstration. Avoid rankings and formal exam pressure. Use diagrams, prediction and targeted interaction for abstract concepts. Browser-local progress is optional after the MVP. The [Learning Experience Plan](LEARNING_EXPERIENCE_PLAN.md) defines the component priorities, accessibility, privacy, performance budgets and pilot criteria.

Suggested project submission: problem statement, scope, working demo or runnable commands, source repository, README, verification results, limitations and short reflection. During holidays, a member may complete smaller milestones independently and ask for help when blocked.

## 9. Reference library and content migration

Existing material should be reused before writing new pages. Classify each current lesson as **required**, **track**, or **reference**.

| Current content | Proposed disposition |
| --- | --- |
| Terminal Basics | Keep navigation/files and command/error essentials required; link pipes and deeper PATH explanations as reference |
| Unix / Windows tracks | Promote WSL into onboarding; keep shell config, permissions, PowerShell details and alternative installs as reference |
| Virtual Environments | Explain the general concept in F3; Python-specific setup moves to A1/A2; Node dependency behavior supports C1/S4; deeper version management stays reference |
| Package Managers | Consolidate general concepts in F3; npm applied in C1/S4; uv applied in A1/A2; pip, semver details and alternative workflows stay reference |
| Version Control | Retain everyday Git/PR workflow in F4 and C2; advanced undo/merges as reference |
| First Project | Retain and simplify; integrate troubleshooting into F5/C1/C2 |
| Python | Reuse in A1/A2; maintain error handling and files/JSON |
| AI Engineering | Move introductory material to A4/A5; make streaming, embeddings/RAG and deeper evaluation optional |
| New material | Computing fundamentals, development environment, general API fundamentals, web architecture, JavaScript/TypeScript, three bounded web quick-starts, and project assessment |

Consolidating means creating a concise guided entry point and linking to deeper pages. It does not mean deleting all detailed lessons or duplicating explanations.

### Logical organization (target information architecture)

```text
content/
  index.md
  computing-fundamentals/
    computer-hardware.md
    operating-systems.md
    program-execution.md
    communication.md
  foundations/
    development-environment/
      windows-wsl/
      macos/
      linux/
    terminal-essentials/
    project-fundamentals/
    git-and-github/
    engineering-workflow/
  first-project/
  software-engineering/
    programming/
    web-fundamentals/
    apis-and-data/
    application-development/
      sveltekit/
      react-vite/
      nextjs/
    deployment/
  ai-engineering/
    python/
    automation/
    apis/
    applied-ai/
    reliability/
  reference/
    platform-guides/
    tooling/
    advanced-git/
    advanced-ai/
    troubleshooting/
```

This is the intended **logical learning structure**, not permission to move every existing file immediately. The current navigation tree and URLs are derived from file paths; moving a file changes its public route. There is no existing prerequisite or track field.

For the first rollout, keep existing content paths and use clearly labeled guided index pages and links. If later physical reorganization is approved, inventory every old URL, define old-to-new mappings and preserve working routes using compatible legacy pages or an explicitly approved redirect strategy. Do not break bookmarks, old links or existing member contributions.

A later UI enhancement could distinguish guided paths and reference material more clearly in the sidebar. That is a separate, optional proposal; the first rollout should work with the current static content renderer and frontmatter.

## 10. Authoring standard

Preserve the requirements in `AGENTS.md` until the revision is approved and the specification is updated. Every new or revised tutorial should have:

1. A short problem statement and a specific learner outcome.
2. A minimal prerequisite list (link to the exact relevant lesson).
3. A short explanation, then a practical action or runnable example.
4. Expected result and one common failure/recovery example.
5. A checkpoint with evidence a learner can demonstrate.
6. A clear next step and links to optional deeper material.
7. A References & Further Reading section with relevant official sources from [SOURCES.md](SOURCES.md); original explanations and visuals, not copied curricula.
8. For abstract concepts, a labeled diagram or purposeful simulation with a text equivalent; post-module quizzes and practical checkpoints as defined in the companion plan.

Use existing `title`, `category`, `difficulty`, `updatedAt` and `order` frontmatter. No new required schema fields without a separately reviewed proposal. Use absolute internal tutorial links and maintain coherent sequencing. Plain Markdown is the default; MDX is reserved for genuine interactivity, such as existing command tabs and checks. Do not add new dependencies for this revision without approval. Review executable MDX changes.

Use one recommended tool per problem. Avoid unexplained acronyms, giant tool lists, copying commands without explaining what they do, exact performance claims without evidence, or asking learners to commit credentials. Verify instructions and API examples against current official documentation when writing the actual lessons.

## 11. Implementation sequence (not authorized by this document alone)

| Stage | Work | Exit criterion |
| --- | --- | --- |
| 0. Approve the spec | Review Phase 0, mandatory scope, WSL default, three web stacks, assessment and the source register | Owner approves or requests changes |
| 1. Inventory and map | Catalog existing files, routes, links and classifications; identify pages to reuse and gaps | Reviewed mapping; no accidental deletions or route breaks |
| 2a. Computing fundamentals MVP | Establish performance baseline, reusable learning primitives, four Phase 0 lessons and initial simulations; pilot with beginners | Learners can explain and demonstrate Phase 0 outcomes; pilot feedback and measurements recorded |
| 2b. Foundations | Write/assemble guided index and compact required lessons; add platform onboarding and WSL fallback; quizzes and practical checks | A beginner can set up and complete F1–F5 |
| 3. First contribution | Simplify C1/C2; verify clean-install, fork/branch and PR workflow | A test learner can complete a contribution without language prerequisites |
| 4. Specializations | Prioritize shared web/API/database lessons and three framework quick-start guides; retain existing Python/AI as electives and expand after the web pilot | Web path has a runnable project; AI material remains accessible; no learner must complete all three web paths |
| 5. Reference and navigation | Label optional material; preserve URLs; assess whether further UI/route changes are needed | Learners can distinguish required vs optional content |
| 6. Validation and pilot | Review with members; test supported environments and broken links; gather feedback and revise | Checks pass, key flows work, and pilot findings are documented |

Follow the companion learning-experience plan for the finer-grained implementation gates. After approval, update `AGENTS.md`, `TASKS.md` and `README.md` to reflect the real implemented state. Do not claim new lessons are published before they are.

### Release acceptance criteria

- [ ] Clear start page identifies Phase 0, required onboarding and one elective learning path.
- [ ] Four computing fundamentals lessons explain the mental model before tooling, with a practical checkpoint.
- [ ] Three web stack options share S1–S3 and have equivalent small exercises; each learner chooses one.
- [ ] Two compact database lessons compare relational SQL and document NoSQL with the same fictional dataset, CRUD practice and a model-choice checkpoint; no paid account or live database is required.
- [ ] The first specialization rollout prioritizes web development; existing Python/AI content remains available as optional material.
- [ ] Official source register and lesson references are maintained.
- [ ] Formative quizzes and targeted simulations remain accessible and browser-local; pilot and performance checks satisfy the companion plan.
- [ ] Windows learners have WSL 2/Ubuntu guidance and a native fallback.
- [ ] macOS and Linux learners do not need to follow Windows instructions.
- [ ] Required path is visibly shorter than the current seven-section curriculum.
- [ ] First contribution requires no prior JavaScript/React or paid service.
- [ ] Learners are able to complete the common foundation checkpoint and follow one track.
- [ ] Every revised lesson includes a concrete outcome and an applicable next step.
- [ ] Existing valuable material is preserved or intentionally consolidated after review.
- [ ] Existing public tutorial URLs are accounted for and remain functional.
- [ ] No backend, database, account system, unnecessary library or redesign is introduced.
- [ ] `npm run check:content`, `npm run lint` and `npm run build` pass.
- [ ] Representative routes, Markdown/MDX components, mobile navigation and platform instructions are checked.
- [ ] Pilot feedback from actual beginner members is recorded; revise instructions where they get stuck.

## 12. Decisions for owner review

The following are proposed defaults, not yet confirmed by an implementation:

- Whether the approximate sixteen-lesson core (plus relevant platform setup) is the right size after the beginner pilot.
- Which concrete production database/backend approach to use for projects requiring server-side persistence. SQLite is the suggested local SQL learning tool; PostgreSQL and MongoDB illustrate the two models. The three web stack recommendations are specified; SvelteKit is the suggested default.
- Whether to keep first rollout paths physically in place (recommended) or approve a later route-preserving reorganization.
- Which exercises and capstone ideas match the current club projects and member access.
- Whether the WSL fallback should use native Windows exclusively or also include a school-approved remote/browser environment.

## 13. Source references

The [official source register](SOURCES.md) is the central external bibliography. The [Learning Experience Plan](LEARNING_EXPERIENCE_PLAN.md) is the companion for interactive learning and assessment. Internal baseline references follow.

- [Current README](../README.md)
- [Current architecture and authoring constraints](../AGENTS.md)
- [Current task roadmap](../TASKS.md)
- [Current curriculum overview](../content/index.md)
- [Existing WSL lesson](../content/terminal-basics/windows/wsl.mdx)
- [Existing first project overview](../content/first-project/index.md)
- [Existing Python overview](../content/python/index.mdx)
- [Existing AI engineering overview](../content/ai-engineering/index.mdx)

**Revision boundary:** This specification is a planning artifact. Review and approve it before changing the curriculum, site code, navigation, dependencies or deployment.
