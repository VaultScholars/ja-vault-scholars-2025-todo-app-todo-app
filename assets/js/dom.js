// Create a single task <li> element
function createTaskElement(task) {
  const li = document.createElement("li");
  li.classList.add("task-item");
  li.setAttribute("data-id", task.id);

  // Left side: checkbox + title + optional meta
  const leftDiv = document.createElement("div");
  leftDiv.classList.add("task-item-left");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("task-checkbox");
  checkbox.checked = task.completed;

  const mainDiv = document.createElement("div");
  mainDiv.classList.add("task-main");

  const title = document.createElement("p");
  title.classList.add("task-title");
  title.textContent = task.title;
  mainDiv.appendChild(title);

  // Optional meta info (category / due date)
  if (task.category || task.dueDate) {
    const meta = document.createElement("p");
    meta.classList.add("task-meta");

    let metaText = "";
    if (task.category) metaText += task.category;
    if (task.category && task.dueDate) metaText += " • ";
    if (task.dueDate) metaText += task.dueDate;

    meta.textContent = metaText;
    mainDiv.appendChild(meta);
  }

  leftDiv.appendChild(checkbox);
  leftDiv.appendChild(mainDiv);

  // Right side: actions (delete button)
  const actionsDiv = document.createElement("div");
  actionsDiv.classList.add("task-actions");

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.classList.add("task-delete-btn");
  deleteBtn.textContent = "Delete";
  actionsDiv.appendChild(deleteBtn);

  // Assemble <li>
  li.appendChild(leftDiv);
  li.appendChild(actionsDiv);

  return li;
}

// Render all tasks to the page
function renderTasks(tasks, listElement, emptyStateElement) {
  listElement.innerHTML = ""; // Clear existing tasks

  if (tasks.length === 0) {
    emptyStateElement.style.display = "block"; // Show empty message
    return;
  } else {
    emptyStateElement.style.display = "none"; // Hide empty message
  }

  tasks.forEach(task => {
    const li = createTaskElement(task);
    listElement.appendChild(li);
  });
}

// Clear the form and focus title input
function clearTaskForm(form) {
  form.reset();
  const titleInput = form.querySelector("#task-title");
  if (titleInput) titleInput.focus();
}
