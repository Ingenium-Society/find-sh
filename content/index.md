---
title: "Welcome"
category: "Home"
difficulty: "beginner"
updatedAt: "2026-11-15"
---

# Building real projects

This is the Software & AI division's working library. It exists to get you from "I've never opened a terminal" to "I've contributed to a real project" — in that order.

No account, no sign-in, and no prior programming experience assumed. Browse the folder tree on the left, or work through the sections below from the top.

## Start here

Read these in order. Each one assumes the previous one, and the last one uses all of them at once.

**The toolchain**

1. **[Terminal Basics](/tutorials/terminal-basics)** — moving around, running commands, reading errors
2. **[Virtual Environments](/tutorials/virtual-environments)** — why your project needs its own isolated set of dependencies
3. **[Package Managers](/tutorials/package-managers)** — installing, pinning, and reproducing dependencies

**Using it**

4. **[Version Control](/tutorials/version-control)** — history, branches, and collaborating through pull requests
5. **[Your First Project](/tutorials/first-project)** — clone a real project, run it, change it, ship it

**Building with it**

6. **[Python](/tutorials/python)** — enough of the language to write scripts that do real work
7. **[AI Engineering](/tutorials/ai-engineering)** — calling model APIs, prompting, structured output, embeddings, and knowing when it works

## Why this order

Most tutorials start with a language. We don't, because the language is rarely what breaks.

What breaks is `command not found`. What breaks is a package installed globally that silently upgrades and takes a different project down with it. What breaks is "it worked on my laptop" — because the dependency versions were never written down.

Those are all toolchain problems. They are boring, they are unglamorous, and they are the difference between a project you can hand to someone else and a project only you can run.

Version control comes fourth for the same reason. It's a tool, not a topic — and it's most useful once you have something worth keeping a history of.

The language comes late for that reason too. Once you can run code, install dependencies, and undo your mistakes, the errors you hit are about the language instead of about your environment — which is a much easier problem to have.

## What this site is not

It is not a computer science course. You won't find big-O notation, sorting algorithms, or an explanation of what a compiler does to a syntax tree.

That material is worth having eventually, but it is not what stops you from building something. Every page here is chosen because it changes what you can do on your own machine this week.

## After this

The sequence currently ends with AI engineering, which is the division's namesake — it takes everything above it at once: a terminal, a project environment, `uv`, git, and Python.

If a topic you need isn't here yet, the [first project section](/tutorials/first-project/ship-it) shows you how to add it yourself. This site is a repository, and it takes contributions.

