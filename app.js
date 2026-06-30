let tasks = [];

document.addEventListener("DOMContentLoaded", () => {
    loadTasks();
    updateTaskList();
    updateStats();

    const addButton = document.getElementById("newTask");
    const taskInput = document.getElementById("taskInput");

    addButton.addEventListener("click", function (event) {
        event.preventDefault();
        addTask();
    });

    taskInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            addTask();
        }
    });
});

const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
};

const loadTasks = () => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
};

const addTask = () => {
    const taskInput = document.getElementById("taskInput");
    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    updateTaskList();
    updateStats();
};

const toggleTaskComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    updateTaskList();
    updateStats();
};

const deleteTask = (index) => {
    tasks.splice(index, 1);

    saveTasks();
    updateTaskList();
    updateStats();
};

const editTask = (index) => {
    const taskInput = document.getElementById("taskInput");

    taskInput.value = tasks[index].text;
    taskInput.focus();

    tasks.splice(index, 1);

    saveTasks();
    updateTaskList();
    updateStats();
};

const updateStats = () => {
    const completedTasks = tasks.filter(task => task.completed).length;
    const totalTasks = tasks.length;

    const progress = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

    document.getElementById("progress").style.width = `${progress}%`;
    document.getElementById("number").innerText = `${completedTasks}/${totalTasks}`;
};

const updateTaskList = () => {
    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const listItem = document.createElement("li");

        listItem.innerHTML = `
            <div class="taskItem">
                <div class="task ${task.completed ? "completed" : ""}">
                    <input 
                        type="checkbox"
                        class="checkbox"
                        ${task.completed ? "checked" : ""}
                        onchange="toggleTaskComplete(${index})"
                    >

                    <p>${task.text}</p>
                </div>

                <div class="icons">
                    <button 
                        type="button" 
                        class="iconBtn editBtn" 
                        onclick="editTask(${index})"
                    >
                        ✎
                    </button>

                    <button 
                        type="button" 
                        class="iconBtn deleteBtn" 
                        onclick="deleteTask(${index})"
                    >
                        🗑
                    </button>
                </div>
            </div>
        `;

        taskList.appendChild(listItem);
    });
};