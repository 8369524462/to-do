// ===== Select DOM elements =====
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const errorEl = document.getElementById("error");
const summary = document.getElementById("summary");
const clearDoneBtn = document.getElementById("clear-done");

// ===== State: an array of task objects =====
// Loaded from localStorage so tasks survive a page refresh (optional extra).
let tasks = loadTasks();

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===== Render: rebuild the list from state =====
function render() {
  list.innerHTML = "";

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No tasks yet. Add one above.";
    list.appendChild(empty);
  }

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task";
    li.dataset.id = task.id;
    if (task.completed) li.classList.add("completed");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.className = "toggle";
    checkbox.setAttribute("aria-label", `Mark "${task.text}" complete`);

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text; // textContent prevents HTML injection

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.textContent = "Remove";
    delBtn.setAttribute("aria-label", `Remove "${task.text}"`);

    li.append(checkbox, span, delBtn);
    list.appendChild(li);
  });

  updateSummary();
  saveTasks();
}

function updateSummary() {
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  summary.textContent =
    total === 0 ? "Nothing here yet." : `${done} of ${total} done`;
  clearDoneBtn.disabled = done === 0;
}

// ===== Add a task =====
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the form from reloading the page

  const text = input.value.trim();
  if (!text) {
    errorEl.textContent = "Type a task before adding it.";
    input.focus();
    return;
  }

  tasks.push({ id: Date.now().toString(), text, completed: false });
  errorEl.textContent = "";
  input.value = "";
  input.focus();
  render();
});

input.addEventListener("input", () => {
  if (errorEl.textContent) errorEl.textContent = "";
});

// ===== Complete / remove tasks with EVENT DELEGATION =====
// One listener on the <ul> handles clicks for every task, including new ones.
list.addEventListener("click", (event) => {
  const li = event.target.closest(".task");
  if (!li) return;
  const id = li.dataset.id;

  if (event.target.classList.contains("delete-btn")) {
    tasks = tasks.filter((t) => t.id !== id);
    render();
  } else if (
    event.target.classList.contains("toggle") ||
    event.target.classList.contains("task-text")
  ) {
    const task = tasks.find((t) => t.id === id);
    task.completed = !task.completed;
    render();
  }
});

// ===== Clear all completed tasks =====
clearDoneBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.completed);
  render();
});

// Initial render
render();
