---
title: "C2 — Ship a meaningful contribution"
category: "Project"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 2
---

# C2 — Ship a meaningful contribution

Your change works locally. Now make it reviewable.

1. Check your branch and inspect the diff:

```bash
git branch --show-current
git status
git diff
```

You should be on improve-tutorial or another descriptive feature branch, not main. If you accidentally edited main but have not committed, create a branch with `git switch -c improve-tutorial` before committing. Inspect every changed file. Do not include credentials, generated files or personal student data.

2. Validate the content and project:

```bash
npm run check:content
npm run lint
npm run build
```

Use npm.cmd on native Windows if needed. If any check fails, read the error; ask a mentor rather than claiming it passed. The [troubleshooting guide](/tutorials/first-project/when-it-breaks) covers common issues.

3. Stage the intended file (replace the example path with the actual file you edited), inspect the staged diff and commit:

```bash
git add content/index.md
git diff --cached
git commit -m "Clarify tutorial instructions"
git remote -v
git push -u origin improve-tutorial
```

Your origin must be your fork or an authorized club remote. Do not use force push. Authenticate through GitHub's supported credentials; never put a token into a command example or commit.

4. Open a pull request on GitHub targeting the club's main branch. State the problem, your change, verification results and any limitations. Respond to feedback with additional commits on the same branch.

**Contributor checkpoint:** a reviewable PR or mentor-approved local branch and diff, plus evidence that you ran the relevant checks. A pending review is still a valid learning outcome; merging is not required.

## References & Further Reading

- [GitHub Docs — Creating a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request)
- [GitHub Docs — Hello World](https://docs.github.com/en/get-started/using-github/hello-world)

## Next

Continue with [Software & Web Engineering](/tutorials/software-engineering) and choose a small web project with your mentor. If you get stuck, use [When It Breaks](/tutorials/first-project/when-it-breaks).
