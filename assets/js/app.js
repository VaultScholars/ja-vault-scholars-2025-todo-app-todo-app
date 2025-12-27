document.addEventListener("DOMContentLoaded", () => {
  // Grab form and task list elements
  const form = document.getElementById("add-task-form");
  const taskList = document.getElementById("task-list");
  const emptyState = document.getElementById("empty-state");

  // Load tasks from localStorage
  let tasks = loadTasks();

  // Initial render
  renderTasks(tasks, taskList, emptyState);

  // Add new task
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent page reload

    const titleInput = document.getElementById("task-title");
    const categoryInput = document.getElementById("task-category");
    const dueDateInput = document.getElementById("task-due-date");

    const title = titleInput.value.trim();
    const category = categoryInput.value;
    const dueDate = dueDateInput.value;

    // Validate title
    if (title === "") {
      alert("Task title cannot be empty");
      return;
    }

    // Create new task object
    const newTask = {
      id: tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
      title,
      category,
      dueDate,
      completed: false
    };

    tasks.push(newTask); // Add to array
    saveTasks(tasks); // Save to localStorage
    renderTasks(tasks, taskList, emptyState); // Update UI
    clearTaskForm(form); // Reset form and focus
  });

  // Event delegation for toggle complete and delete
  taskList.addEventListener("click", (event) => {
    const target = event.target;
    const listItem = target.closest(".task-item");
    if (!listItem) return;

    const taskId = Number(listItem.dataset.id);

    // Toggle completed state
    if (target.classList.contains("task-checkbox")) {
      const task = tasks.find(t => t.id === taskId);
      if (!task) return;
      task.completed = !task.completed;
      saveTasks(tasks);
      renderTasks(tasks, taskList, emptyState);
      return;
    }

    // Delete task
    if (target.classList.contains("task-delete-btn")) {
      tasks = tasks.filter(t => t.id !== taskId);
      saveTasks(tasks);
      renderTasks(tasks, taskList, emptyState);
      return;
    }
  });
});
