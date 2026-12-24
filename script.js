
/* =================================
   TASK MANAGER PRO
   Application State
================================= */

// Load saved tasks from LocalStorage
let tasks = JSON.parse(
    localStorage.getItem("taskManagerTasks")
) || [];


/* =================================
   DOM ELEMENTS
================================= */

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const productivity = document.getElementById("productivity");

const taskList = document.getElementById("taskList");


/* =================================
   SAVE DATA
================================= */

function saveTasks() {
    localStorage.setItem(
        "taskManagerTasks",
        JSON.stringify(tasks)
    );
}


/* =================================
   UPDATE DASHBOARD
================================= */

function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const percentage = total > 0
        ? Math.round((completed / total) * 100)
        : 0;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;
    productivity.textContent = percentage + "%";
}


/* =================================
   RENDER TASKS
================================= */

function renderTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        taskList.innerHTML = `
            <div class="empty-state">
                <h3>No tasks yet</h3>
                <p>Create your first task to get started.</p>
            </div>
        `;

        updateDashboard();
        return;
    }

    tasks.forEach(task => {

        const taskElement = document.createElement("div");

        taskElement.className = "task-item";

        if (task.completed) {
            taskElement.classList.add("completed");
        }

        taskElement.innerHTML = `
            <label class="task-info">
                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                >

                <span>${escapeHTML(task.title)}</span>
            </label>

            <button class="delete-btn">
                Delete
            </button>
        `;

        // Complete task
        const checkbox = taskElement.querySelector("input");

        checkbox.addEventListener("change", () => {

            task.completed = checkbox.checked;

            saveTasks();
            renderTasks();

        });

        // Delete task
        const deleteButton = taskElement.querySelector(".delete-btn");

        deleteButton.addEventListener("click", () => {

            tasks = tasks.filter(
                item => item.id !== task.id
            );

            saveTasks();
            renderTasks();

        });

        taskList.appendChild(taskElement);

    });

    updateDashboard();
}


/* =================================
   SECURITY HELPER
================================= */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}


/* =================================
   CREATE TASK
================================= */

function createTask(title) {

    if (!title.trim()) {
        return;
    }

    const newTask = {
        id: crypto.randomUUID(),
        title: title.trim(),
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.unshift(newTask);

    saveTasks();
    renderTasks();

}


/* =================================
   INITIALIZE APPLICATION
================================= */

renderTasks();

// TASK MODAL CONTROLS

const taskModal = document.getElementById("taskModal");
const openTaskModal = document.getElementById("openTaskModal");
const closeTaskModal = document.getElementById("closeModal");
const cancelTaskModal = document.getElementById("cancelModal");

function openModal() {
    taskModal.classList.add("active");
}

function closeModal() {
    taskModal.classList.remove("active");
}

openTaskModal.addEventListener("click", openModal);
closeTaskModal.addEventListener("click", closeModal);
cancelTaskModal.addEventListener("click", closeModal);

// Close when clicking outside the modal
taskModal.addEventListener("click", function(event) {
    if (event.target === taskModal) {
        closeModal();
    }
});

// Close with Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeModal();
    }
});
