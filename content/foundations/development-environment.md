---
title: "Your development environment"
category: "Engineering Foundations"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 1
---

# Your development environment

A project is a folder of files, not an application that exists only inside an editor. Your editor helps you change the files; a terminal runs tools against them.

**Outcome:** open a workspace, create a text file and identify where the terminal runs.

| Tool | Job |
| --- | --- |
| Editor / IDE | Read, edit, navigate and debug source code |
| Shell | Interpret commands |
| Terminal | Display and interact with the shell |
| Runtime | Execute a program in a supported environment |
| Git | Record and compare file changes |

Use VS Code for this course. If it is already installed, open it. Otherwise follow the next setup lesson. A full IDE often includes more integrated build and debugging features; VS Code can provide many of these through extensions.

1. Make a folder named `ingenium-practice` in a location you own.
2. In VS Code choose File → Open Folder. Select the folder, not just a file.
3. Create `notes.txt` containing a sentence and save it.
4. Open Terminal → New Terminal. The prompt shows where commands are run.
5. In Bash/Zsh type `pwd`; in PowerShell type `Get-Location`. Compare with your folder.

If you have not yet installed VS Code, use your file manager and existing text editor to create the file. Return here after setup. On a WSL machine, use the Linux workspace, not a Windows folder accidentally opened from the wrong environment.

**Checkpoint:** show the file in the editor and in your file manager; explain which tool edits the file and which runs commands.

## References & Further Reading

- [VS Code — Getting Started](https://code.visualstudio.com/docs/getstarted/getting-started)
- [Microsoft — Developing in WSL](https://code.visualstudio.com/docs/remote/wsl)

## Next

[Set up your machine](/tutorials/foundations/setup)
