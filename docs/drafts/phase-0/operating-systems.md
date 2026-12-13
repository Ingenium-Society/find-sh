---
title: "What is an operating system?"
category: "Computing Fundamentals"
difficulty: "beginner"
updatedAt: "2026-12-09"
order: 2
---

# What is an operating system?

When you double-click a file, something has to find it, decide which application opens it, give that application memory, and let it use the screen and keyboard.

**By the end:** distinguish your operating system, an application, a file and a running process.

## Find the note you saved

Open File Explorer, Finder or your Linux file manager. Locate your disposable note from the previous lesson. Create a folder named `ingenium-practice` in your own documents area, then copy the note into it. You now have two separate files.

An operating system (OS) manages hardware resources and provides services to applications. Windows, macOS and Linux-based systems are examples. A file manager is an application that uses those services.

```text
You
 |
Application (editor, browser, file manager)
 |
Operating system (files, processes, devices, memory)
 |
Hardware (CPU, RAM, storage, input/output)
```

This is a simplified layering model; applications use operating-system services, but real systems also include libraries, drivers and other layers.

## Files, folders and paths

A file contains stored data. A folder (directory) organizes files and other folders. A path describes where something lives.

```text
Documents/
  ingenium-practice/
    note.txt
```

The path `Documents/ingenium-practice/note.txt` describes the location relative to the containing directory in this example. Your actual system may display a different absolute path or filename extension. Keep practice files in your own folder.

## Program versus process

The editor's program is stored on your computer. When you open it, the operating system creates or uses a running process. A process is a running instance of a program, with its own execution state and resources. A browser may use several processes. Closing an app window does not always stop every process; some keep running in the background.

Open the editor and look at your system monitor. Close the editor normally and observe what changes. Do not end unfamiliar system processes.

## GUI versus CLI

A graphical user interface (GUI) lets you click buttons, windows and menus. A command-line interface (CLI) lets you type commands. Both can access operating-system services. A terminal is a tool for interacting with a command-line program; later lessons introduce the shell and commands.

Windows and Linux are not just different ways to display a terminal. WSL gives Windows users a Linux environment for development. You will set it up only if your machine supports it and you have permission.

## Quick check

If you close your editor, does that mean the saved note has been deleted?

**Answer:** no. Closing a running app is different from deleting stored data. Unsaved edits may need to be recovered or saved first.

## Try it

Show your mentor or yourself the original file and copied file in the file manager. Open one of them, point out a running app in the system monitor, and explain why the file still exists after the app closes.

## References & Further Reading

- [Code.org — How Computers Work](https://code.org/en-US/resources/videos)
- [Raspberry Pi Foundation — Computing Curriculum](https://www.raspberrypi.org/curriculum/)

## Next

[How does code become a program?](/tutorials/computing-fundamentals/program-execution)
