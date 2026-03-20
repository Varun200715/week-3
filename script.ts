// Task Type Interface
interface Task {
    text: string;
    completed: boolean;
}

// Load tasks from localStorage
let tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");

// DOM Elements (Type Casting)
const taskList = document.getElementById("taskList") as HTMLUListElement;
const totalCount = document.getElementById("totalCount") as HTMLElement;
const completedCount = document.getElementById("completedCount") as HTMLElement;
const taskInput = document.getElementById("taskInput") as HTMLInputElement;

// Save to localStorage
function saveTasks(): void {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update Dashboard Stats
function updateStats(): void {
    totalCount.textContent = tasks.length.toString();
    const completed = tasks.filter(task => task.completed).length;
    completedCount.textContent = completed.toString();
}

// Render Tasks
function renderTasks(): void {
    taskList.innerHTML = "";

    tasks.forEach((task: Task, index: number) => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.textContent = task.text;

        span.onclick = () => toggleTask(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = () => deleteTask(index);

        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    updateStats();
}

// Add Task
function addTask(): void {
    const taskText: string = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const newTask: Task = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";
    saveTasks();
    renderTasks();
}

// Toggle Task
function toggleTask(index: number): void {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Delete Task
function deleteTask(index: number): void {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Enter Key Support
taskInput.addEventListener("keypress", (e: KeyboardEvent) => {
    if (e.key === "Enter") {
        addTask();
    }
});

// Initial Render
renderTasks();