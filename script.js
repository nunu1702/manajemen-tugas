// DOM Elements
const taskInput = document.getElementById("taskInput");
const btnInput = document.getElementById("btnTaskInput");
const taskList = document.getElementById("taskList");
const totalTaskEl = document.getElementById("totalTask");
const activeTaskEl = document.getElementById("activeTask");
const completedTaskEl = document.getElementById("completedTask");
const filterBtns = document.querySelectorAll(".btn-content");

// State variables
let tasks = [];
let currentFilter = "all";

// Initialize application
function init() {
  loadData();
  setupEventListeners();
  render();
  updateStats();
  
  // Set default active filter button
  document.querySelector(`.btn-content[data-filter="${currentFilter}"]`)
    .classList.add("active");
}

// Set up event listeners
function setupEventListeners() {
  btnInput.addEventListener("click", addTask);
  
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
  });
  
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class from all buttons
      filterBtns.forEach((b) => b.classList.remove("active"));
      
      // Add active class to clicked button
      btn.classList.add("active");
      
      // Set current filter
      currentFilter = btn.dataset.filter;
      
      // Render tasks with new filter
      render();
    });
  });
}

// Add new task
function addTask() {
  const text = taskInput.value.trim();
  
  if (!text) {
    alert("Silahkan masukkan tugas Anda");
    return;
  }
  
  const newTask = {
    id: Date.now(),
    text,
    completed: false,
    createdAt: new Date().toISOString()
  };
  
  tasks.push(newTask);
  saveTasks();
  taskInput.value = "";
  
  render();
  updateStats();
}

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load data from localStorage
function loadData() {
  const storedTasks = localStorage.getItem("tasks");
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
  }
}

// Get filtered tasks based on current filter
function getFilteredTasks() {
  switch (currentFilter) {
    case "active":
      return tasks.filter(task => !task.completed);
    case "completed":
      return tasks.filter(task => task.completed);
    default:
      return tasks;
  }
}

// Render tasks to DOM
function render() {
  const filteredTasks = getFilteredTasks();
  taskList.innerHTML = "";
  
  filteredTasks.forEach((task) => {
    const taskItem = document.createElement("div");
    taskItem.className = `text ${task.completed ? "completed" : ""}`;
    taskItem.innerHTML = `
      <input type="checkbox" class="task-checkbox" ${
        task.completed ? "checked" : ""
      }>
      <h1>${task.text}</h1>
      <button class="btn-delete">X</button>
    `;
    
    const checkbox = taskItem.querySelector(".task-checkbox");
    const btnDelete = taskItem.querySelector(".btn-delete");
    
    checkbox.addEventListener("change", () => toggleTask(task.id));
    btnDelete.addEventListener("click", () => deleteTask(task.id));
    
    taskList.appendChild(taskItem);
  });
}

// Toggle task completion status
function toggleTask(id) {
  tasks = tasks.map(task => 
    task.id === id ? {...task, completed: !task.completed} : task
  );
  
  saveTasks();
  render();
  updateStats();
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  render();
  updateStats();
}

// Update statistics
function updateStats() {
  totalTaskEl.textContent = tasks.length;
  activeTaskEl.textContent = tasks.filter(task => !task.completed).length;
  completedTaskEl.textContent = tasks.filter(task => task.completed).length;
}

// Initialize the application
init();