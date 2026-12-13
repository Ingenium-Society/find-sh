---
title: "Debug like an engineer"
category: "Engineering Foundations"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 9
---

# Debug like an engineer

A useful bug report describes what you expected, what happened, how to reproduce it and the exact error. Make one change at a time.

In your scratch hello-project, replace the source with:

```javascript
const points = 5;
console.log(pionts);
```

Run `node hello.js`. Read the reference error and identify the misspelled name. Change `pionts` to `points` and run again. Expected output: `5`.

| Step | Question |
| --- | --- |
| Reproduce | Can I make the failure happen again? |
| Observe | What exact message, file or input is involved? |
| Isolate | What is the smallest example that fails? |
| Fix | What one change addresses the evidence? |
| Verify | Does the original failing example now pass? |

A successful build is not proof that every behavior is correct. Try both the normal case and an edge case. For the web track, the browser developer tools Console and Network panels show client errors and requests.

**Checkpoint:** write a four-line bug report for the deliberate error, including before/after output. For project-specific errors see [When It Breaks](/tutorials/first-project/when-it-breaks).

## References & Further Reading

- [VS Code — Debugging](https://code.visualstudio.com/docs/debugtest/debugging)
- [MDN — What are browser developer tools?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools)

## Next

[Work with documentation and AI](/tutorials/foundations/documentation-and-ai)
