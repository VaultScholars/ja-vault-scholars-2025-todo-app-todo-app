// app.js
// This file controls what the app does.
// Students will fill in the logic for adding, updating, and deleting tasks.

// The array where all tasks will be stored
let tasks = [];

// ID counter for new tasks
let nextTaskId = 1;

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("add-task-form");
  const taskList = document.getElementById("task-list");
  const emptyStateElement = document.getElementById("empty-state");
  const todoInput = document.getElementById("task-title");
  const dueDateInput = document.getElementById("task-due-date");
  const categoryInput = document.getElementById("task-category")
  const categoryTabs = document.getElementById("category-tabs");

  tasks = loadTasks();
  renderTasks(tasks, listElement, emptyStateElement);
  // When starting the app:
  // - Load tasks from localStorage
  // - Update nextTaskId so it doesn't conflict
  // - Show tasks on the page
  // TODO: Load tasks and render them



  // When the user submits the form to add a task:
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = todoInput.value.trim();
    if (text === '') return;

    addTodo(text);
    clearTaskForm(form);
  });

  function addTodo(){
    if (todoInput.value !== ''){
      const newTask = {
        id: Date.now(),
        title: todoInput.value,
        dueDate: dueDateInput.value,
        category: categoryInput.value,
        completed: false
      }; 
     tasks.push(newTask);
     saveTasks(tasks);
     renderTasks(tasks, listElement, emptyStateElement);
     todoInput.value= '';
     dueDateInput.value= '';
     categoryInput.value= '';
    }
  
    // What should happen here:
    // - Read values from the form (title, category, due date)
    // - Validate that the title is not empty
    // - Create a new task object
    // - Add it to the tasks array
    // - Save updated tasks to localStorage
    // - Update the page to show the new task
    // - Clear the form
    // TODO: Add a new task
  }


  // When clicking inside the task list (“event delegation”):
  taskList.addEventListener("click", (event) => {
    const listItem = event.target.closest("[data-id]");
    const taskId = Number(listItem.dataset.id);
    if (!listItem) {
        console.warn("Task not found for id:", taskId);
        return;
    }

        if (event.target.classList.contains("task-checkbox")) {
            toggleTask(taskId);
        }
        if (event.target.classList.contains("task-delete-btn")) {
            deleteTask(taskId);
        }


    // If the checkbox was clicked:
    function toggleTask(taskId) {
      const index = tasks.findIndex (t => t.taskId === taskId);
        if (index !== -1) {
          tasks[index].completed = !tasks[index].completed;
          saveTasks(tasks);
          renderTasks(tasks, listElement, emptyStateElement);
        }
    

      // What should happen here:
      // - Find the matching task in the array
      // - Toggle its completed state
      // - Save updated tasks
      // - Update the page
      // TODO: Toggle completed state
      return;
    }

    // If the delete button was clicked:
    function deleteTask(taskId) {
      const index = tasks.findIndex(task => task.id ===taskId);
       if (index !== -1) {
          tasks.splice(index, 1);
          saveTasks(tasks);
          renderTasks(tasks, listElement, emptyStateElement);
       }

      // What should happen here:
      // - Remove the task from the tasks array
      // - Save updated tasks
      // - Update the page
      // TODO: Delete the task
      return;
    }
  });

  const filterButtons = document.querySelectorAll("button[data-category]");

  filterButtons.forEach(button => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const category = button.getAttribute("data-category");
      makeActive(button);

      let filteredTasks;
      if (category === "all") {
        filteredTasks = tasks;
      } else {
        filteredTasks= tasks.filter(task => task.category === category);
      }

      renderTasks(filteredTasks, listElement, emptyStateElement);

    });
  });

  function makeActive(clickedButton){
    filterButtons.forEach(btn => btn.classList.remove("active"));
    clickedButton.classList.add("active");
  }

  window.addEventListener('DOMContentLoaded', () => {
    const alltab = document.querySelector('button[data-category="all"');
    if (alltab){
      makeActive(alltab);
      renderTasks(tasks, listElement, emptyStateElement);
    }
  })

});
