---
title: "Track a change with Git"
category: "Engineering Foundations"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 7
---

# Track a change with Git

Git records snapshots of tracked files. GitHub hosts repositories for sharing; Git works locally even without an account.

In your hello-project (a disposable folder you own), first add a `.gitignore` file:

```gitignore
node_modules/
.env
.env.local
```

Then:

```bash
git init -b main
git status
git add hello.js package.json package-lock.json README.md .gitignore
git diff --cached
git commit -m "Create practice project"
git switch -c improve-message
```

If Git asks for an identity, set repository-local practice values (for a real remote use your GitHub-approved identity or noreply address):

```bash
git config user.name "Ingenium learner"
git config user.email "learner@example.invalid"
```

Retry the commit. Change the message in hello.js, save and run:

```bash
git diff
git add hello.js
git diff --cached
git commit -m "Improve greeting"
git log --oneline -3
```

The working tree is your current files, staging selects changes, a commit records a snapshot, and a branch names a line of work. The log now contains two commits. Switching branches can change the files you see; commit or safely set aside changes first. Do not use destructive reset or force push.

**Checkpoint:** show the diff before committing and explain the two commit messages. See [Git basics](/tutorials/version-control/git-basics) for more examples.

## References & Further Reading

- [Pro Git — Recording changes](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository)
- [Pro Git — Branches](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)

## Next

[Collaborate with GitHub](/tutorials/foundations/github-collaboration)
