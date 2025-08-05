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
const init = () => {
  loadData();
  setupEventListeners();
  render();
  updateStats();

  // Set default active filter button
  document
    .querySelector(`.btn-content[data-filter="${currentFilter}"]`)
    ?.classList.add("active");
};

// Set up event listeners
const setupEventListeners = () => {
  btnInput.addEventListener("click", () => addTask());

  taskInput.addEventListener("keypress", (e) => e.key === "Enter" && addTask());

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
};

// Add new task
const addTask = () => {
  const text = taskInput.value.trim().replace(/</g, "&lt;");

  if (!text) {
    alert("Silahkan masukkan tugas Anda");
    return;
  }

  const newTask = {
    id: Date.now(),
    text,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  saveTasks();
  taskInput.value = "";

  render();
  updateStats();
};

// Save tasks to localStorage
const saveTasks = () => {
  try {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } catch (e) {
    console.error("error add data", e);
  }
};

// Load data from localStorage
const loadData = () => {
  const storedTasks = localStorage.getItem("tasks");
  tasks = storedTasks ? JSON.parse(storedTasks) : [];
};

// Get filtered tasks based on current filter
const getFilteredTasks = () => {
  const filterOptions = {
    active: () => tasks.filter((task) => !task.completed),
    completed: () => tasks.filter((task) => task.completed),
    all: () => tasks,
  };
  return filterOptions[currentFilter]?.() || tasks;
};

// Render tasks to DOM
const render = () => {
  const filteredTasks = getFilteredTasks();
  taskList.innerHTML = "";

  filteredTasks.forEach((task) => {
    const taskItem = document.createElement("div");
    taskItem.className = `text ${task.completed ? "completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;

    const textEl = document.createElement("h1");
    textEl.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "X";

    checkbox.addEventListener("change", () => toggleTask(task.id));
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    taskItem.append(checkbox, textEl, deleteBtn);
    taskList.appendChild(taskItem);
  });
};

// Toggle task completion status
const toggleTask = (id) => {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

  saveTasks();
  render();
  updateStats();
};

// Delete task
const deleteTask = (id) => {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  render();
  updateStats();
};

// Update statistics
const updateStats = () => {
  totalTaskEl.textContent = tasks.length;
  activeTaskEl.textContent = tasks.filter((task) => !task.completed).length;
  completedTaskEl.textContent = tasks.filter((task) => task.completed).length;
};

// Initialize
init();
