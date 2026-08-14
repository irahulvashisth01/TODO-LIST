const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const total = document.getElementById("total");
const completed = document.getElementById("completed");
const clearCompleted = document.getElementById("clearCompleted");

let tasks = JSON.parse(localStorage.getItem("rahulTodoTasks") || "[]");

function save() {
  localStorage.setItem("rahulTodoTasks", JSON.stringify(tasks));
}

function render() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => {
      tasks[index].done = checkbox.checked;
      save();
      render();
    });

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      tasks.splice(index, 1);
      save();
      render();
    });

    li.append(checkbox, span, del);
    taskList.appendChild(li);
  });

  const doneCount = tasks.filter(t => t.done).length;
  total.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"}`;
  completed.textContent = `${doneCount} completed`;
  emptyState.style.display = tasks.length ? "none" : "block";
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.unshift({ text, done: false });
  taskInput.value = "";
  save();
  render();
  taskInput.focus();
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", e => {
  if (e.key === "Enter") addTask();
});

clearCompleted.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.done);
  save();
  render();
});

render();
