---
title: "HTML and CSS"
category: "Software Engineering"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 3
---

# HTML and CSS

HTML describes the structure of a page; CSS describes its appearance. JavaScript adds behavior.

Create a new folder named `web-practice`. Create these files:

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Ingenium task board</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <main>
      <h1>Club task board</h1>
      <p id="summary">2 tasks open</p>
      <ul id="tasks">
        <li>Sketch layout</li>
        <li>Build task list</li>
      </ul>
      <button id="complete" type="button">Complete first task</button>
    </main>
    <script src="script.js" defer></script>
  </body>
</html>
```

```css
/* style.css */
* { box-sizing: border-box; }
body {
  margin: 0;
  font: 1rem/1.5 system-ui, sans-serif;
  background: #f4f4f5;
  color: #18181b;
}
main {
  max-width: 40rem;
  margin: 2rem auto;
  padding: 1rem;
  background: white;
}
button { min-height: 44px; padding: .5rem 1rem; }
button:focus-visible { outline: 3px solid #1d4ed8; }
.done { text-decoration: line-through; }
```

Create an empty script.js file for the next lesson. Open index.html in your browser. Change the heading and background color; save and reload. Narrow the window to phone size.

| Concept | Meaning |
| --- | --- |
| Element | A structural part such as a button |
| Attribute | Extra information, e.g. id |
| Selector | Which elements a CSS rule targets |
| Property | What a rule changes |
| Box model | Content, padding, border and margin |

Use meaningful headings, labels and buttons instead of clickable generic boxes. Never use color alone to communicate completion.

**Checkpoint:** show the same readable page at narrow and wide widths. Explain which file controls structure and which controls styling.

## References & Further Reading

- [MDN — Core learning modules](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core)
- [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Next

[DOM and events](/tutorials/software-engineering/dom-and-events)
