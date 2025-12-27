// Key to store tasks in localStorage
const STORAGE_KEY = "vault_scholars_todo_tasks";

// Load tasks from localStorage
function loadTasks() {
  // Get stored JSON string
  const stored = localStorage.getItem(STORAGE_KEY);
  // If nothing is stored, return empty array
  return stored ? JSON.parse(stored) : [];
}

// Save tasks array to localStorage
function saveTasks(tasks) {
  const tasksJson = JSON.stringify(tasks); // Convert array to string
  localStorage.setItem(STORAGE_KEY, tasksJson); // Save string
}
