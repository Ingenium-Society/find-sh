# Phase 0 interactive preview — historical archive

The original pilot implemented the reusable quiz and three new simulations in src/components/learning, registers them for MDX, and reuses FileSystemExplorer. The four lesson bodies, overview and checkpoint have been wired to the components here, outside content/ pending required validation. No original tutorial or deployment is changed.

The Phase 0 lessons now live under `content/computing-fundamentals` on the integrated implementation branch. Use the current content directly; do not run the historical staging script on an integrated checkout. The pilot's automated checks passed in run [48799151082](https://github.com/Ingenium-Society/find-sh/actions/runs/48799151082). Full integrated CI and learner pilot are separate.

## Historical local preview instructions

Use Node 22 LTS or a compatible newer supported Node version. With a clean checkout of this branch:

```bash
npm ci
node --experimental-strip-types --test scripts/phase0-models.test.mjs scripts/phase0-mdx.test.mjs
node scripts/stage-phase0.mjs
npm run check:content
npm run lint
npm run build
npm run dev
```

Open http://localhost:3000/tutorials/computing-fundamentals. The staging script copies six preview files into content/computing-fundamentals and replaces the unchanged baseline welcome page. It refuses to overwrite an existing section or a changed welcome file. It does not commit or push. If an error occurs, inspect the local changes before retrying. Commit the staged content only after checks and browser review pass.

## Manual review checklist

- Open / edit / lose power / reopen; save first and repeat; close without saving; reset.
- Step normal example, then typo example, backwards and forwards; reset.
- Existing filesystem explorer: verify the simulated tree and path change, keyboard/touch controls.
- Localhost: stopped server, running server, wrong port, missing resource, reset.
- Quiz: initial unanswered state, six selected answers, 5/6 and 4/6, explanations and reset. Confirm a text-only alternative works.
- Check light/dark, keyboard focus, small viewport and text alternatives. No animations or external requests are required. Inspect actual browser network activity, shared client bundle size and build output.
- Ensure all 55 original content files and their routes still exist. Confirm new links and all six new routes resolve; use the existing content check and production build.
- Record pilot feedback and real Vercel usage separately before further expansion.

## Validation status

22 direct deterministic model assertions passed during authoring, including validation of the six actual quiz questions. All six test cases in the repository's Node model test file also passed on Node 22.16, and the pure TypeScript models passed strict no-emit type checking with TypeScript 5.8.3. Both local test copies were checked against their committed Git blob hashes before running. These are model-level checks, not React/MDX integration tests. GitHub/npm DNS access was unavailable in the authoring runtime, so the Next.js dependency install, actual MDX compiler, lint, production build, UI/browser tests and performance baseline have not been run. Do not merge or publish before they pass.

There are no new dependencies, API calls, server-side execution, database, auth or localStorage in this MVP. Interactive state is temporary and no member data is collected. The source register and Phase 0 draft lesson references remain applicable. The later web-first rollout, WSL onboarding and SQL/NoSQL lessons are not implemented here.

## Quiz data compatibility

The first CI build revealed that next-mdx-remote v6 removes expression-valued JSX attributes, so the checkpoint's original `questions={...}` prop was absent during prerendering. The fix uses a literal `questionsJson` attribute, validated JSON decoding, and a real compileMDX regression test. MDX JavaScript blocking remains enabled; no dependency or compiler setting has changed. The new CI result is required before publishing the pilot.
