---
title: "How does code become a program?"
category: "Computing Fundamentals"
difficulty: "beginner"
updatedAt: "2026-12-09"
order: 3
---

# How does code become a program?

Source code is a human-readable description of what we want a computer to do. A programming language gives us rules for writing those instructions.

**By the end:** trace a tiny program, predict its output, and explain a simple error. No language installation or prior syntax knowledge is required.

## Predict the output before reading the answer

This is a small JavaScript example. Read it in order:

```javascript
let points = 3;
points = points + 2;
console.log(points);
```

| Step | Instruction | Value of points | Output |
| --- | --- | --- | --- |
| 1 | Start with three points | 3 | Nothing yet |
| 2 | Add two to the current value | 5 | Nothing yet |
| 3 | Display the current value | 5 | 5 |

A variable is a named value or binding that a program can use. The value associated with `points` changes from 3 to 5. This table models the state after each instruction; real engines do much more work behind the scenes.

Try predicting the output again if the second line adds 10 instead. You can trace it on paper.

## How the computer runs it

```text
Source code -> language implementation/runtime -> instructions executed by CPU
                        |
              reads input, uses memory and produces output
```

A CPU executes machine instructions, not English-like source text directly. Language implementations translate or interpret source code in different ways.

| Term | Practical meaning |
| --- | --- |
| Source code | Text you write and edit |
| Compiler | Translates code into another form, often before execution |
| Interpreter | Executes code using a language implementation |
| Runtime | Environment and supporting services in which code runs (e.g. a browser's JavaScript environment) |

These are simplified roles, not mutually exclusive categories; modern language engines can combine interpretation and compilation. You do not need to study machine code here.

## What if an instruction is wrong?

Consider this changed example:

```javascript
let points = 3;
console.log(pionts);
```

The second line uses a name that was never declared. In a normal JavaScript environment, the mistake produces a reference error instead of printing the intended number. The exact message depends on the environment. Read the error, compare the names, then change `pionts` to `points`.

Debugging means investigating a problem, changing something based on evidence and verifying the result. An error is information, not a verdict on your ability.

## Try it

Write three plain-language instructions to add points to a house score. Make a table that shows the value after each step. Change one number, predict the new output, and compare it with your trace. You may use the provided worked example even without a JavaScript runtime.

## References & Further Reading

- [Harvard CS50 — Week 0](https://cs50.harvard.edu/x/weeks/0/)
- [MDN — Core learning modules](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core)

## Next

[How computers communicate](/tutorials/computing-fundamentals/communication)
