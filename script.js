// Load tasks from localStorage
var tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
// DOM Elements (Type Casting)
var taskList = document.getElementById("taskList");
var totalCount = document.getElementById("totalCount");
var completedCount = document.getElementById("completedCount");
var taskInput = document.getElementById("taskInput");
// Save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
// Update Dashboard Stats
function updateStats() {
    totalCount.textContent = tasks.length.toString();
    var completed = tasks.filter(function (task) { return task.completed; }).length;
    completedCount.textContent = completed.toString();
}
// Render Tasks
function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach(function (task, index) {
        var li = document.createElement("li");
        if (task.completed) {
            li.classList.add("completed");
        }
        var span = document.createElement("span");
        span.textContent = task.text;
        span.onclick = function () { return toggleTask(index); };
        var deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = function () { return deleteTask(index); };
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
    updateStats();
}
// Add Task
function addTask() {
    var taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }
    var newTask = {
        text: taskText,
        completed: false
    };
    tasks.push(newTask);
    taskInput.value = "";
    saveTasks();
    renderTasks();
}
// Toggle Task
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}
// Delete Task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}
// Enter Key Support
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});
// Initial Render
renderTasks();
