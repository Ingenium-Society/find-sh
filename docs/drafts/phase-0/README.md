# Phase 0 — pilot lesson drafts

**Status:** Draft content, not published. The owner has approved the general direction; this batch is ready for content review and full repository validation, not a deployed implementation.

These are complete initial Markdown lesson drafts with frontmatter, diagrams, observable activities, worked examples, checks and source links. They intentionally live outside `content/` until the required validation can run. The planned URLs in them point to the eventual tutorial routes; these links are not live yet. The interactive controls described here are not implemented.

## Publication map

| Draft | Intended destination | Outcome / interaction |
| --- | --- | --- |
| index.md | content/computing-fundamentals/index.md | A short introduction; order 0, ahead of future IDE onboarding |
| computer-hardware.md | content/computing-fundamentals/computer-hardware.md | V01: open, edit, save, power loss |
| operating-systems.md | content/computing-fundamentals/operating-systems.md | V03: reuse FileSystemExplorer, explain real OS vs model |
| program-execution.md | content/computing-fundamentals/program-execution.md | V02: curated program stepper, predict and trace |
| communication.md | content/computing-fundamentals/communication.md | V04: simulated localhost start/stop/request |
| checkpoint.md | content/computing-fundamentals/checkpoint.md | Six scenario-based questions and practical demonstration |

The checkpoint is an assessment, not an additional required theory lesson. Do not add any tool installation before Phase 0.

## Small first rollout

1. Create an implementation branch from the latest main, reconcile the revision 3.2 planning docs from docs/curriculum-v3 without overwriting other work, and review AGENTS.md.
2. Measure a baseline of representative plain lesson and existing interactive page before adding widgets. Preserve current build and content paths.
3. Copy the six drafts to the destinations above. Keep all existing 55 content files and routes. Adjust the welcome page to add Phase 0 first, retain the current working toolchain path, and distinguish optional Python/AI; don't link unfinished future lessons. For the transition from Phase 0, the currently available next section is Terminal Basics, with Windows WSL onboarding linked; replace this bridge when the new F1 onboarding exists.
4. Keep text and worked examples as permanent alternatives. Convert only the relevant pages to MDX once interactive components are ready. Do not leave both .md and .mdx at a single slug. Reuse existing FileSystemExplorer. See the companion [learning plan](../../LEARNING_EXPERIENCE_PLAN.md) for widget priority and performance constraints.
5. Add the reusable quiz/feedback and the three new small client-side simulations (V01, V02, V04). Use native controls, deterministic fixtures and reset actions; no execution of learner code or network requests. V03 is reuse, not a rebuild.
6. Verify source URLs, actual examples, content checker, lint and production build; validate keyboard/touch interaction, no-request simulation behavior, page rendering and route-level bundle sizes. Use 3–5 volunteers as a suggested pilot, with no personal data collected by the website.
7. Revise the drafts and document pilot results before expanding to full foundations, WSL onboarding and web development. Keep the SvelteKit / React + Vite / React + Next.js options and two SQL/NoSQL lessons in the later web rollout, rather than pulling them into Phase 0.

## Simulation acceptance cases (before coding)

| ID | Initial state | Action and expected result |
| --- | --- | --- |
| V01 | Saved text A; no open app | Open -> working copy A; edit to B -> unsaved B; power loss -> working copy gone; reopen -> A. Save B first -> reopen B. Explain autosave and data loss caveats. |
| V02 | Step 0; no assigned variables | Next -> assign 3; next -> assign 5; next -> output 5; reset returns step 0. Alternate fixture with misspelled name stops and explains error. No eval. |
| V03 | Existing virtual directory tree | Navigate to project and open example; compare path to real file manager; explicitly no real filesystem access. |
| V04 | Server stopped | Request localhost:3000 -> simulated connection failure; start -> request returns 200 and example body; wrong port -> connection failure in fixture; stop -> request fails again. No real request is sent. |
| Quiz | No answers selected | Submit only after all selected, 5/6 meets suggested 80% target; missed concept feedback, retry and reset work; no navigation lock. Answers are not private exam data. |

## Validation status

Repository inspection confirmed 55 existing content files and no Phase 0 routes. This environment cannot clone the repository or install dependencies (GitHub hostname resolution failed), so `npm run check:content`, lint, build and performance checks have **not** run. Do not merge or deploy this as a finished feature. No application files, dependency files or existing tutorials were modified by this draft batch.

Sources: [SOURCES.md](../../SOURCES.md) (CF01–CF05, LX01, LX05–LX07). Follow the official source register, revision 3.2 [curriculum specification](../../CURRICULUM_REVISION.md) and current [AGENTS.md](../../../AGENTS.md).
