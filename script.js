// =====================
// ELEMENTS
// =====================
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const themeBtn = document.getElementById("themeToggle");

// Filter buttons (add these in HTML)
const filterAll = document.getElementById("filterAll");
const filterActive = document.getElementById("filterActive");
const filterCompleted = document.getElementById("filterCompleted");

let currentFilter = "all";

// =====================
// ON LOAD
// =====================
window.onload = () => {
    loadTasks();
    loadTheme();
};

// =====================
// ADD TASK
// =====================
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const text = taskInput.value.trim();
    if (!text) {
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        text,
        completed: false
    };

    saveTask(task);
    renderTasks();
    taskInput.value = "";
}

// =====================
// CREATE TASK UI
// =====================
function createTask(task) {
    const li = document.createElement("li");
    li.dataset.id = task.id;
    li.className = task.completed ? "completed" : "";
    li.innerHTML = `
        <span class="task-text">${task.text}</span>
        <div>
            <span class="edit-btn">✏️</span>
            <span class="delete-btn">❌</span>
        </div>
    `;

    // Toggle completed
    li.querySelector(".task-text").addEventListener("click", () => {
        toggleTask(task.id);
    });

    // Edit task
    li.querySelector(".edit-btn").addEventListener("click", () => {
        editTask(task.id);
    });

    // Delete task
    li.querySelector(".delete-btn").addEventListener("click", () => {
        removeTask(task.id);
    });

    taskList.appendChild(li);
}

// =====================
// FILTER LOGIC
// =====================
filterAll.addEventListener("click", () => {
    currentFilter = "all";
    renderTasks();
});

filterActive.addEventListener("click", () => {
    currentFilter = "active";
    renderTasks();
});

filterCompleted.addEventListener("click", () => {
    currentFilter = "completed";
    renderTasks();
});

// =====================
// LOCAL STORAGE
// =====================
function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTask(task) {
    const tasks = getTasks();
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function removeTask(id) {
    let tasks = getTasks();
    tasks = tasks.filter(task => task.id !== id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function toggleTask(id) {
    const tasks = getTasks();
    tasks.forEach(task => {
        if (task.id === id) task.completed = !task.completed;
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

// =====================
// EDIT TASK
// =====================
function editTask(id) {
    const tasks = getTasks();
    const task = tasks.find(t => t.id === id);

    const newText = prompt("Edit task:", task.text);
    if (newText === null || newText.trim() === "") return;

    task.text = newText.trim();
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

// =====================
// RENDER TASKS
// =====================
function renderTasks() {
    taskList.innerHTML = "";
    let tasks = getTasks();

    if (currentFilter === "active") {
        tasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === "completed") {
        tasks = tasks.filter(task => task.completed);
    }

    tasks.forEach(task => createTask(task));
}

// =====================
// THEME (DARK / LIGHT)
// =====================
themeBtn.addEventListener("click", toggleTheme);

function toggleTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeBtn.innerText = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeBtn.innerText = "🌙 Dark Mode";
    }
}

function loadTheme() {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        themeBtn.innerText = "☀️ Light Mode";
    }
}
