const addBtn = document.getElementById("addBtn");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const modeToggle = document.getElementById("modeToggle");
const clearAllBtn = document.getElementById("clearAllBtn");
const searchInput = document.getElementById("searchInput");

// Load todos & theme on startup
document.addEventListener("DOMContentLoaded", () => {
  loadTodos();
  loadTheme();
});

addBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});
modeToggle.addEventListener("click", toggleTheme);
clearAllBtn.addEventListener("click", clearAllTodos);
searchInput.addEventListener("input", filterTodos);

function addTodo() {
  const task = todoInput.value.trim();
  if (task === "") return alert("Please enter a task!");
  const todo = { text: task, completed: false };
  addTodoToDOM(todo);
  saveTodoToLocal(todo);
  todoInput.value = "";
}

function addTodoToDOM(todo) {
  const li = document.createElement("li");
  if (todo.completed) li.classList.add("completed");

  li.innerHTML = `
    <span>${todo.text}</span>
    <button class="delete-btn">✖</button>
  `;
  todoList.appendChild(li);

  // Toggle completion
  li.querySelector("span").addEventListener("click", () => {
    li.classList.toggle("completed");
    updateTodoStatus(todo.text, li.classList.contains("completed"));
  });

  // Delete task
  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
    deleteTodoFromLocal(todo.text);
  });
}

/* ---------- Local Storage Management ---------- */
function saveTodoToLocal(todo) {
  const todos = getTodosFromLocal();
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
}

function getTodosFromLocal() {
  const todos = localStorage.getItem("todos");
  return todos ? JSON.parse(todos) : [];
}

function loadTodos() {
  const todos = getTodosFromLocal();
  todos.forEach(addTodoToDOM);
}

function deleteTodoFromLocal(taskText) {
  const todos = getTodosFromLocal().filter((t) => t.text !== taskText);
  localStorage.setItem("todos", JSON.stringify(todos));
}

function updateTodoStatus(taskText, completed) {
  const todos = getTodosFromLocal();
  const updated = todos.map((t) =>
    t.text === taskText ? { ...t, completed } : t
  );
  localStorage.setItem("todos", JSON.stringify(updated));
}

function clearAllTodos() {
  if (confirm("Are you sure you want to clear all tasks?")) {
    todoList.innerHTML = "";
    localStorage.removeItem("todos");
  }
}

/* ---------- Theme Management ---------- */
function toggleTheme() {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  modeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

function loadTheme() {
  const theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark");
    modeToggle.textContent = "Light Mode";
  }
}

/* ---------- Search / Filter ---------- */
function filterTodos() {
  const searchTerm = searchInput.value.toLowerCase();
  const tasks = todoList.querySelectorAll("li");
  tasks.forEach((task) => {
    const text = task.querySelector("span").textContent.toLowerCase();
    task.style.display = text.includes(searchTerm) ? "flex" : "none";
  });
}
