# To-Do List Web App (Vanilla JavaScript)

A front-end To-Do list built with plain HTML, CSS and JavaScript — no frameworks or libraries.

## Features
- Add tasks with the **Add task** button or the Enter key
- Mark tasks complete by ticking the checkbox or clicking the task text (toggles a `completed` class)
- Remove any task with its **Remove** button
- **Clear completed** removes all finished tasks at once
- Live "X of Y done" counter
- Empty-input validation with an error message
- Tasks are saved in `localStorage`, so they survive a page refresh
- Responsive layout for mobile, keyboard-accessible

## Files
| File | Purpose |
|------|---------|
| `index.html` | Structure: input form, task list, footer |
| `style.css` | Layout, colors, completed-task styling, responsive rules |
| `script.js` | State (array of tasks), rendering, event handling |

## How it works
1. Tasks are stored in an array of objects: `{ id, text, completed }`.
2. Every change (add, toggle, delete) updates the array and calls `render()`, which rebuilds the list in the DOM — the UI updates instantly with no page reload.
3. The form's `submit` event uses `event.preventDefault()` to stop the page from reloading.
4. A single click listener on the `<ul>` uses **event delegation** to handle the checkbox and Remove button of every task, including ones added later.

## Run locally
1. Clone the repo and open the folder in VS Code.
2. Install the **Live Server** extension (or run `npx live-server`).
3. Right-click `index.html` → **Open with Live Server**.

## Testing checklist
- [x] Add a task (button and Enter key)
- [x] Try adding an empty task → error message shows
- [x] Mark a task complete and back to incomplete
- [x] Remove a task
- [x] Clear completed tasks
- [x] Refresh the page → tasks are still there

## Screenshots
_Add your screenshots to a `screenshots/` folder and link them here, e.g._
`![App screenshot](screenshots/todo.png)`

## What I learned
DOM selection and manipulation, event listeners, event delegation, preventing default behavior, toggling classes, and keeping the UI in sync with an array-based state.

---

## Interview Questions & Answers

**1. How do you select elements in the DOM?**
`document.getElementById("id")`, `document.querySelector(".css-selector")` (first match), `document.querySelectorAll("li")` (NodeList of all matches), plus older methods like `getElementsByClassName` and `getElementsByTagName` (live HTMLCollections).

**2. What are event listeners?**
Functions that run when an event (click, submit, keydown, input…) happens on an element. Added with `element.addEventListener("click", handler)` and removed with `removeEventListener`.

**3. Explain event delegation.**
Instead of adding a listener to every child, you add one listener to a common parent and use `event.target` to see which child was clicked. It works for elements added later and uses less memory. This app uses one listener on the `<ul>` for all tasks.

**4. How do you prevent default behavior in JS?**
Call `event.preventDefault()` inside the handler — e.g. to stop a form submit from reloading the page or a link from navigating.

**5. Difference between var, let and const?**
- `var`: function-scoped, hoisted (initialized as `undefined`), can be redeclared.
- `let`: block-scoped, can be reassigned, not redeclared in the same scope.
- `const`: block-scoped, cannot be reassigned (but objects/arrays it points to can still be mutated).
`let`/`const` are in the "temporal dead zone" until declared.

**6. How do bubbling and capturing work?**
An event travels in three phases: **capturing** (from `window` down to the target), **target**, then **bubbling** (from the target back up to `window`). Listeners run in the bubbling phase by default; pass `{ capture: true }` to run in the capturing phase. `event.stopPropagation()` stops further travel.

**7. How do you add and remove classes in JS?**
`el.classList.add("x")`, `el.classList.remove("x")`, `el.classList.toggle("x")`, `el.classList.contains("x")`.

**8. What is a closure?**
A function that remembers the variables from the scope where it was created, even after that outer function has finished.
```js
function counter() { let n = 0; return () => ++n; }
const next = counter(); next(); // 1
next(); // 2
```

**9. Explain arrow functions.**
A shorter function syntax: `const add = (a, b) => a + b;`. They don't have their own `this` (they use `this` from the surrounding scope), have no `arguments` object, and can't be used as constructors.

**10. Difference between == and ===?**
`==` compares after type conversion (`"5" == 5` is `true`); `===` compares value **and** type with no conversion (`"5" === 5` is `false`). Prefer `===`.
