// Elements
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const deadlineInput = document.getElementById("deadlineInput");
const priorityInput = document.getElementById("priorityInput");
const categoryInput = document.getElementById("categoryInput");
const taskList = document.getElementById("taskList");
const toggleModeBtn = document.getElementById("toggleModeBtn");
const searchInput = document.getElementById("searchInput");
const sortBtn = document.getElementById("sortBtn");

// Load tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.forEach(task => renderTask(task));

// Add task
addTaskBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    const deadline = deadlineInput.value;
    const priority = priorityInput.value;
    const category = categoryInput.value;

    if(text && deadline) {
        const task = { text, deadline, priority, category, completed: false };
        tasks.push(task);
        saveTasks();
        renderTask(task);
        taskInput.value = "";
        deadlineInput.value = "";
    } else alert("Please enter task and deadline");
});

// Save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render task
function renderTask(task) {
    const li = document.createElement("li");
    li.classList.add(task.priority.toLowerCase());

    const today = new Date().toISOString().split('T')[0];
    const daysLeft = Math.ceil((new Date(task.deadline) - new Date())/(1000*60*60*24));
    
    if(!task.completed && task.deadline < today) li.classList.add("overdue");
    else if(!task.completed && daysLeft <= 2) li.classList.add("near-deadline");

    const taskInfo = document.createElement("div");
    taskInfo.classList.add("task-info");
    taskInfo.innerHTML = `<span>${task.text} (${task.category})</span><small>Deadline: ${task.deadline} (${daysLeft} days left)</small>`;

    if(task.completed) li.classList.add("completed");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✓";
    completeBtn.classList.add("complete-btn");
    completeBtn.addEventListener("click", () => {
        task.completed = !task.completed;
        li.classList.toggle("completed");
        saveTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => {
        taskList.removeChild(li);
        tasks = tasks.filter(t => t !== task);
        saveTasks();
    });

    li.appendChild(taskInfo);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

// Dark/Light Mode
toggleModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    document.body.classList.toggle("light-mode");
});

// Search
searchInput.addEventListener("input", () => {
    const filter = searchInput.value.toLowerCase();
    taskList.innerHTML = "";
    tasks.filter(t => t.text.toLowerCase().includes(filter)).forEach(renderTask);
});

// Sort by deadline
sortBtn.addEventListener("click", () => {
    tasks.sort((a,b) => new Date(a.deadline) - new Date(b.deadline));
    taskList.innerHTML = "";
    tasks.forEach(renderTask);
});
