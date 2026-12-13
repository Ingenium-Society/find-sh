# find-sh — Interactive Learning Experience Plan

**Status:** Proposed; no implementation authorized by this document  
**Date:** 2026-12-09 (revision 3.2)  
**Companions:** [Curriculum Revision Specification](CURRICULUM_REVISION.md) · [Official Sources](SOURCES.md)  
**Audience:** Absolute beginners in the Ingenium Society Software & AI Engineering division

## 1. Objective

Make find-sh a visual, interactive engineering learning environment rather than a text-heavy tutorial library. Learners should understand how a computer works, see what software does, predict what happens next, experiment safely, and demonstrate understanding by building something real.

Keep the existing file-explorer layout and static content architecture. This plan adds a learning experience layer, not a new application architecture or a complete redesign.

### Non-goals

- A full computer science course, hardware engineering curriculum or comprehensive programming language course.
- Accounts, a database, cloud-synced scores, leaderboards, or formal online exams.
- Arbitrary code execution, remote terminals, hosted sandboxes or live AI API calls.
- A 3D engine, WebAssembly runtime, heavy animation framework, or new dependencies for the MVP.
- Animating every paragraph or converting all Markdown into MDX.

## 2. Learning pattern

Every guided lesson follows a compact sequence:

1. **Understand:** a plain-language explanation with a concrete analogy or labeled diagram.
2. **Predict:** ask the learner what will happen before showing the result.
3. **Explore:** let the learner manipulate one meaningful concept in a simulation or worked example.
4. **Apply:** give a real-world task, preferably on their own computer.
5. **Check:** provide immediate, explanatory feedback and a next step.

Use this pattern flexibly. A static diagram or short worked example is sufficient when an interactive widget would add no learning value. Explain what simulations simplify and avoid confusing them with actual system behavior. The U.S. Institute of Education Sciences practice guide supports combining visual and verbal explanations, connecting concrete and abstract representations, and using retrieval quizzes and worked examples [1].

## 3. Computing fundamentals before tooling

The companion curriculum now specifies a required four-lesson Phase 0, subject to review and pilot findings. Keep it to four short lessons rather than a large prerequisite course.

| Lesson | Concepts | Demonstration / checkpoint |
| --- | --- | --- |
| 0.1 — What is a computer? | Input/output, CPU, RAM, storage, hardware vs software; bits and bytes only as a practical unit of information | Predict what happens when an app opens, a file is saved, or power is lost; identify real hardware on their machine |
| 0.2 — What is an operating system? | OS, applications, files, directories, processes; GUI and CLI as two ways to interact with the system | Find a saved file, distinguish a running app from a stored program, and identify which OS they are using |
| 0.3 — How does code become a program? | Source code, instructions, runtime/interpreter/compiler at a conceptual level, input/output, state and errors | Step through a tiny program, predict its output and explain why a deliberate error occurs |
| 0.4 — How computers communicate | Client/server, network vs internet vs web, URLs and requests; introduce localhost conceptually | Trace a simple browser request and explain why a local server must be running |

Teach deeper networking and HTTP details in the specialization; WSL installation follows in platform onboarding. Introduce binary through an optional small bit-toggle exercise rather than requiring arithmetic conversions, logic gates or assembly. Do not require programming fluency before this phase. Learners who demonstrate the checkpoint may skip the guided lessons.

The revised mandatory sequence is Phase 0 → Engineering Foundations → First Contribution (approximately 16 short core lessons plus the relevant OS setup). Preserve the two specialization paths from the main spec; prioritize the web specialization for the initial rollout and retain Python/AI as an elective. Web learners choose one among SvelteKit, React + Vite, and React + Next.js after shared fundamentals.

## 4. Visualization and simulation backlog

Build only the first four MVP experiences initially (including the existing filesystem explorer). The remaining backlog is intentionally deferred until a pilot demonstrates value.

| ID | Experience | Learner interaction and outcome | Placement | Priority |
| --- | --- | --- | --- | --- |
| V01 | Computer model | Open, edit, save, close, simulate power loss; observe CPU activity, working memory and saved data; distinguish temporary and persistent state | 0.1 | MVP |
| V02 | Program stepper | Step through curated instructions, observe variable values and output, find a simple error; no arbitrary code execution | 0.3; reused in programming tracks | MVP |
| V03 | Filesystem explorer | Reuse and improve the existing FileSystemExplorer; navigate files and predict paths/commands | 0.2 / terminal fundamentals | MVP |
| V04 | Localhost simulator | Start/stop a simulated server, send a request, see response or connection error | 0.4 / first contribution | MVP |
| V05 | OS and WSL environment explorer | Switch Windows and Linux views, compare home directories and project locations, identify correct tool context | WSL onboarding | Next |
| V06 | Dependency visualizer | See source files, runtime, dependency manifest, installed packages and lockfile; explain install vs run | Project fundamentals | Next |
| V07 | Git history | Stage, commit, branch and switch in a small simulated history; explain local vs remote | Git fundamentals | Next |
| V08 | API request playground | Select method, payload and fixture; observe status, response and error handling | Both specialization tracks | Later |
| V09 | Database explorer | Toggle relational tables and JSON-like documents using the same fictional house-points/task dataset; create, read, update and delete records, inspect relationships and filtered results | S3.DB1–DB2 | Web rollout (after fundamentals MVP/pilot) |
| V10 | AI output and validation | Choose a prompt and fixture, see valid/invalid structured output and repair with validation | AI engineering | Later |
| V11 | Binary explorer | Toggle eight bits; view numeric representation and simple storage examples | Optional reference | Later |

Each simulation must have labeled controls, a reset action, meaningful feedback, a text explanation and a real-world connection. Use user-controlled steps rather than constant autoplay. Explain model limitations, e.g. the computer model is schematic, not a cycle-accurate emulator; the localhost simulator sends no real requests.

### Shared web learning, not three simulation libraries

Use the same framework-neutral program stepper, localhost model, HTTP playground and data/CRUD model for all web learners. Each framework quick-start uses the same small fictional task-board exercise and equivalent outcomes (component, state, event, fixture/API data, loading/error state, build). Show short annotated Svelte and JSX/TSX examples in the respective quick-start, not a separate simulator per framework. Reuse React guidance for Vite and Next.js. Explain that Vite is tooling, Svelte/React provide UI, and SvelteKit/Next.js can provide application and server capabilities. React + Vite learners may complete a frontend-only project; a separate backend is necessary for server logic. Use V09 for two brief shared database lessons: SQL-first practice with curated INSERT/SELECT/UPDATE/DELETE examples (SQLite is an optional local exercise), followed by document-model CRUD and a simple model-choice question. Render a small relationship diagram and a JSON-like document view; a safe in-memory fixture and fixed controls simulate the queries, with a reset button and text alternative. Show what is simplified, validate inputs, and perform no arbitrary query execution, network requests, real database access or student-data collection. PostgreSQL and MongoDB are illustrative examples; production database selection is deferred. These choices do not change the technology used to implement find-sh.

## 5. Assessment design

| Assessment | Format | Rule |
| --- | --- | --- |
| In-lesson knowledge check | 1–2 short questions, prediction or reveal | Unscored; explain the answer |
| Post-module quiz | Approximately 5–8 scenario-based questions | Immediate feedback after submit; retry without penalty |
| Practical checkpoint | One observable task or small project artifact | Mentor or learner verifies the outcome |
| Review quiz | Optional short retrieval practice after later modules | Revisit important earlier concepts; no new prerequisite |

Quiz formats: single select initially; add multiple-select or ordering only if clearly needed and keyboard accessible. Avoid trick questions and vocabulary-only recall. Distractors should represent common misconceptions and each item should have an explanation. Provide a review of missed concepts and a link to the relevant lesson.

Proposed self-check threshold: 80%, rounded upward to the minimum whole number of correct items (e.g. 4/5 or 7/8). This is a suggested mastery target, not an enforced navigation gate. A high quiz score does not replace a practical checkpoint. The learner may retry or continue at any time.

Example: after learning about RAM and storage, predict what happens to unsaved edits during a power loss. Feedback distinguishes volatile memory and persistent files and acknowledges autosave/recovery as a possible exception. Avoid claims that saved files can never be lost.

## 6. Local progress and privacy

Add optional device-local progress after the quiz MVP is stable. Record only stable lesson/module IDs, completion flags, quiz version, best/latest score and optional attempt count. No name, email, API key, personal answer text, student record or third-party analytics requirement.

Use a versioned localStorage key (e.g. find-sh:progress:v1) [5]. Read storage after hydration, validate stored data, tolerate unavailable storage and corrupted data, and offer a clear reset option. Stable IDs must survive route changes; quiz revisions should invalidate only the affected assessment's stale score. Explain that local progress may disappear, differs by browser and device, and is not an official club record. All lessons remain usable without storage.

Optional later: export a small progress summary without personal information. Do not add synchronization or mentor dashboards without separate approval.

## 7. Technical architecture

Retain the constraints in AGENTS.md: Next.js App Router, React, TypeScript, Tailwind, static generation, Markdown/MDX content under /content, no runtime filesystem access, and no new dependencies without approval.

- Static lesson text, diagrams and answers are built with the existing content pipeline.
- Use ordinary Markdown and inline/static SVG for non-interactive material.
- Add small React Client Components for stateful interactions; keep the surrounding content static [2].
- Reuse CheckYourself, CommandTabs, FileSystemExplorer and Callout where appropriate. Register new MDX components in src/lib/mdx-components.ts only after implementation approval.
- Store quiz questions, explanation text and simulation scenarios alongside the relevant content, not hard-coded into generic UI components. Use typed, serializable props and stable IDs; use a restricted data model rather than evaluating strings.
- Use React state and deterministic fixtures for the simulators. Do not use eval, new Function, shell execution, live APIs or unrestricted network access.
- Static content remains understandable with JavaScript disabled; a simulation can show a text-based worked example instead.
- Keep existing URLs functional. Update authoring rules and tests as components are introduced, not in this documentation-only phase.

Proposed reusable components (names are illustrative):

```text
src/components/
  learning/
    ConceptDiagram.tsx       # static or user-stepped diagrams
    Quiz.tsx                 # reusable assessment and explanations
    ComputerSimulator.tsx
    ProgramStepper.tsx
    LocalhostSimulator.tsx
    ProgressIndicator.tsx    # optional, after MVP
src/lib/
  learning/
    types.ts
    quiz.ts                  # pure grading and validation
    progress.ts              # local persistence, versioning
```

Preserve the existing FileSystemExplorer rather than rebuilding it without a demonstrated need. Keep new components dark-mode aware. Measure route-level client bundles because a shared registry can accidentally pull unrelated components into ordinary lessons. If a widget becomes heavy, isolate it behind an on-demand client entry point and confirm actual code splitting [3].

## 8. Performance and Vercel usage

Interactivity executes in the learner's browser. Clicking a quiz option, moving a simulated file or stepping through code must generate no network request. Static HTML, scripts and assets still consume transfer and request quotas; builds, previews, public visitors and prefetching also count toward usage.

Initial project-specific performance budgets (proposed, not measured):
- No new runtime server functions, database calls, paid API calls or external services for this feature.
- No new dependencies for the MVP; use native HTML, React, Tailwind, SVG and CSS.
- Aim for no more than 100 KB additional compressed JavaScript transferred for an interactive lesson versus its measured baseline, and no meaningful increase on unrelated plain lessons.
- Prefer compact local SVG/CSS; avoid remote video, large image sets, WebGL, Monaco, full Python/JS interpreters and always-running effects in MVP.
- Test on a representative older/low-end laptop, a phone and a throttled connection; confirm touch and keyboard usability.
- Establish a real transfer/request/build baseline first and compare before rollout. Inspect production builds and browser network waterfalls, including automatic prefetching.
- Review Vercel Usage for actual transfer, requests, build usage and function invocations after release; review the account's current plan and eligibility.

Illustration only: 30 learners × 40 lesson visits × 0.5 MB average transfer ≈ 0.6 GB/month. At 500 learners × 170 visits × 0.2 MB ≈ 17 GB/month. These are assumptions, not forecasts or limits; cached assets, page prefetch, public traffic and other deployments change actual consumption.

Vercel's documentation lists Hobby fair-use guidelines of up to 100 GB Fast Data Transfer per month and the Hobby plan's 1 million Edge Requests allowance [6–8]. Check the actual account dashboard before relying on those numbers. Hobby is for personal, non-commercial use; confirm that the club's deployment is eligible rather than assuming eligibility because the site is educational. Do not upgrade a plan without the owner's approval.

## 9. Accessibility and quality

- Keyboard-operable controls, visible focus, readable text, high contrast in light/dark mode, and accessible status feedback.
- Don't communicate correct/incorrect, process state or data movement through color alone.
- Give diagrams meaningful text equivalents [4]; include an alternative way to understand every simulation.
- Respect prefers-reduced-motion [9]; offer explicit controls to pause or reset motion and do not rely on animation timing.
- Use responsive layouts, touch-friendly targets, native buttons/radio controls and concise labels.
- Quiz scoring is deterministic and tested for correct/incorrect answers, empty inputs, resets, retries and version changes. No answer key is secret because quizzes are formative and statically shipped.
- Verify simulation states and errors against the underlying concept; label simplified examples. Do not transmit personal information or collect student answers.
- Validate question IDs, option IDs, answer keys and explanations. Reuse npm run check:content for MDX and internal links; add narrowly scoped validation of learning data if needed.

## 10. Implementation roadmap

| Phase | Deliverable | Gate before proceeding |
| --- | --- | --- |
| 0 — Finalize docs | Review integrated computing fundamentals, three web stack pathways and official references in SOURCES.md; confirm scope and lesson IDs | Owner approves planning docs |
| 1 — Baseline and design | Record current production/bundle/transfer metrics; establish visual/quiz interaction patterns; select two sample lessons | Small design and baseline review |
| 2 — Learning primitives | Reusable Quiz, feedback, progress-free grading, diagram/step controls and necessary MDX integration | Deterministic tests, accessibility, build checks |
| 3 — Fundamentals MVP | Four short Phase 0 lessons; V01/V02/V04 plus reuse V03; one post-module quiz and one practical checkpoint | Learner can predict, explain and demonstrate core concepts |
| 4 — Pilot | Ask 3–5 volunteer beginners (proposed sample) to try core lessons, quizzes and real tasks; observe confusion and device performance | Feedback addressed; acceptable network/JS cost; no broken routes |
| 5 — Expand selectively | WSL, terminal, project fundamentals, Git and first contribution; add module quizzes; optional local progress | Each new component has a clear learning purpose and fits budget |
| 6 — Specialization experiences | Prioritize shared web/API concepts, V09 SQL/NoSQL model and CRUD exercise, three compact web quick-starts, targeted quizzes and projects; preserve existing AI content and expand AI simulations later | Web learners choose one stack; SQL and document models are understood without a live database; no paid services required |
| 7 — Release and review | Validate routes, document component contracts, run checks, review actual Vercel usage | Owner approves release; monitor and iterate using ordinary club feedback |

The roadmap is gated by results rather than fixed deadlines. Do not implement the full backlog before testing the fundamentals MVP.

## 11. Acceptance checklist

- [ ] The beginner can follow the computing mental model before learning tooling.
- [ ] At least one hands-on simulation complements an explanation in each of the most abstract Phase 0 lessons.
- [ ] MVP uses the existing filesystem explorer rather than duplicating it.
- [ ] Module quizzes provide helpful explanations and unlimited retries; quiz scores never block learning.
- [ ] A practical task verifies understanding independently of the quiz score.
- [ ] Quiz and simulation interactions work without network requests.
- [ ] Static architecture, existing URLs and repository constraints are preserved.
- [ ] Text alternatives, keyboard controls, touch layout, dark mode and reduced motion are verified.
- [ ] Baseline and after-change production measurements are recorded; proposed budgets reviewed.
- [ ] npm run check:content, npm run lint and npm run build pass.
- [ ] Volunteer pilot findings are documented before expanding beyond MVP.
- [ ] The actual hosting account's usage and plan eligibility are checked.
- [ ] Authoring docs explain how to add and validate quiz/simulation data once the feature exists.

## 12. Official references for this plan

These implementation references were checked via web search on 2026-12-09. The centralized [SOURCES.md](SOURCES.md) register covers the broader curriculum, computing fundamentals, framework options, assessment and implementation. The numbered references below remain local citations for this plan; see LX01–LX10 for corresponding register entries.

1. U.S. Department of Education, Institute of Education Sciences — [Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/wwc/PracticeGuide/1): visual/verbal explanations, worked examples, quizzing, delayed review.
2. Next.js — [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components): client boundaries, state and browser APIs.
3. Next.js — [Lazy Loading](https://nextjs.org/docs/app/guides/lazy-loading): load interactive components when needed; verify actual bundle behavior.
4. W3C Web Accessibility Initiative — [Understanding WCAG 2.2: Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content): equivalent text alternatives.
5. MDN Web Docs — [Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage): browser-local persistence and storage exceptions.
6. Vercel — [Hobby Plan](https://vercel.com/docs/plans/hobby): included usage and personal-use restriction.
7. Vercel — [Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines): transfer/build guidelines and commercial-use restrictions.
8. Vercel — [Limits](https://vercel.com/docs/limits): applicable platform and plan limits.
9. MDN Web Docs — [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion): user motion preferences.

## 13. Decisions for review

- The proposed four-lesson Phase 0 and four MVP experiences, including reuse of FileSystemExplorer; validate scope through the pilot.
- Web-first rollout and three compact web quick-starts sharing transferable concepts and simulation components; SQL-first database literacy plus a short NoSQL comparison; concrete production backend/database selection remains open.
- Five to eight quiz questions per module and a non-blocking 80% self-check target.
- Optional local progress only after the MVP; no accounts or shared scoring.
- Proposed JavaScript budgets and pilot sample, subject to actual measurement.
- Keep the existing curriculum's layout and architecture; any larger UI redesign is separate.

**Revision boundary:** This file is a planning document. Do not change lessons, dependencies, navigation, deployments or application code until the owner reviews and approves the plan. No implementation or performance measurements have been performed for this document.
