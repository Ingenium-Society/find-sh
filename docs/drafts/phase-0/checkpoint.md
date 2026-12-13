---
title: "Computing Fundamentals checkpoint"
category: "Computing Fundamentals"
difficulty: "beginner"
updatedAt: "2026-12-09"
order: 5
---

# Computing Fundamentals checkpoint

Try these six questions before looking at the answers. Aim for at least five correct (the suggested 80% self-check target rounded upward). You can retry, review a lesson or continue at any time. A score does not replace the practical task.

## Questions

1. A saved note contains A, but an unsaved change adds B. With autosave off, power fails. Which is most likely? A: every saved file disappears; B: saved A remains and unsaved B may be lost; C: the CPU permanently stores B.
2. You close a text editor normally. What generally happens to its saved note? A: it remains in storage; B: it is always deleted; C: it becomes a running process.
3. Which is an example of an OS service an app uses? A: choosing your favorite color; B: managing access to files and allocating memory; C: permanently storing every keystroke in the CPU.
4. A program sets points to 4, adds 3, and prints points. What is its output? A: 4; B: 3; C: 7.
5. A browser requests localhost:3000 and no program is listening there. What should you check first? A: whether the expected server is running at that port; B: whether to delete your browser; C: whether to replace the SSD.
6. An application receives an HTTP 404 response. Which is the best interpretation? A: the browser definitely has no network connection; B: the server responded, but the requested resource was not found or was reported as such; C: RAM has permanently failed.

## Answers and explanations

<details>
<summary>Reveal answers after trying</summary>

| Question | Answer | Why |
| --- | --- | --- |
| 1 | B | RAM normally loses working state without power; persistent storage normally retains saved data. Autosave or recovery may affect the result. Review [computer hardware](/tutorials/computing-fundamentals/computer-hardware). |
| 2 | A | A saved file is stored data, not the running editor. Review [operating systems](/tutorials/computing-fundamentals/operating-systems). |
| 3 | B | The OS manages system resources and provides services to applications. |
| 4 | C | Trace the state: 4, then 7, then print 7. Review [program execution](/tutorials/computing-fundamentals/program-execution). |
| 5 | A | The browser needs a reachable listening server at the specified address and port. Review [communication](/tutorials/computing-fundamentals/communication). |
| 6 | B | HTTP status is a response from the server; it is not the same as a connection failure. |

</details>

## Practical checkpoint

Use a disposable note and a small paper trace. Demonstrate four things:

- Explain which part of the machine executes instructions, where working data lives, and where your saved note lives.
- Find the note in a folder, identify the OS and show a running application in the system monitor.
- Predict and trace the output of a three-step program, including one changed value or misspelled name.
- Draw a browser-server request and response and explain what happens when a local server is stopped.

A mentor may check your explanation or you may self-check against the learning outcomes. If a school device limits access, use a mentor-approved equivalent. No installation, paid service or GitHub account is needed for this checkpoint.

## Next

Continue with [Terminal Basics](/tutorials/terminal-basics). Windows users can review [WSL](/tutorials/terminal-basics/windows/wsl) as part of their development setup. Follow your school's device and administrator policies.
