---
title: "What is a computer?"
category: "Computing Fundamentals"
difficulty: "beginner"
updatedAt: "2026-12-09"
order: 1
---

# What is a computer?

When you edit a document, the computer has to accept your input, process it, show you a result, and remember the parts you choose to save.

**By the end:** explain where your saved and unsaved work is, and why the CPU, memory and storage have different jobs.

## Open a text editor and type a note

Open a plain-text editor (Notepad on Windows, TextEdit in plain-text mode on macOS, or any simple Linux editor). Create a disposable note with the text `Hello Ingenium`. Save it somewhere you can find. Add another word without deliberately saving, then think about what has changed.

```text
Keyboard (input) -> running editor -> screen (output)
                         |
                  CPU processes instructions
                  RAM holds working data
                         |
                  Save writes to storage
```

This is a simplified diagram of the jobs, not an exact circuit diagram. Real devices move data through many components and caches.

| Part | Its job | In the note example |
| --- | --- | --- |
| CPU (central processing unit) | Executes machine instructions | Runs the editor's instructions |
| RAM (random access memory) | Holds working data for running programs | Holds the editor's current working state |
| Storage (SSD/HDD/flash) | Keeps files across normal shutdowns | Stores the saved note |
| Input | Information enters the system | Keyboard, mouse, microphone or touch |
| Output | Information leaves the system | Screen, speakers or printer |

Hardware is the physical device. Software is the instructions and data that run on it. The editor is software; the keyboard is hardware.

## Predict: what happens when power is lost?

Suppose your saved file says `Hello Ingenium`, but the editor currently shows `Hello Ingenium Club` and autosave is off.

- The saved version normally remains in persistent storage.
- The unsaved change may disappear because RAM is volatile (it normally loses its contents when power is removed).
- Autosave or recovery features may have stored another copy. Storage itself is not immune to corruption or failure.

Do not actually cut the power to test this. Instead, use a disposable file and close it without saving if the editor asks. Reopen the saved file. Some apps autosave, so if your result differs, check the editor's settings rather than assuming the model is wrong.

## Bits and bytes

Computers encode data as bits (0 or 1). Eight bits make one byte. A file's size in bytes describes the amount of stored data, not necessarily the number of visible characters. Text, photos and programs use different encodings. You do not need to convert large binary numbers yet.

## Quick check

Which upgrade primarily helps a computer hold more working data for running programs: more RAM or a larger SSD?

**Answer:** more RAM. A larger SSD mainly increases persistent storage capacity. Actual performance depends on the workload and other hardware.

## Try it on your device

Open Task Manager, Activity Monitor or your system monitor and find the CPU and memory readings. Find your saved note in the file manager and view its size. Explain which of the three hardware roles each reading or file relates to.

## References & Further Reading

- [Code.org — How Computers Work](https://code.org/en-US/resources/videos)
- [Harvard CS50 — Week 0](https://cs50.harvard.edu/x/weeks/0/)

## Next

[What is an operating system?](/tutorials/computing-fundamentals/operating-systems)
