let tasks = [];

const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

function createTask(taskText) {

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Excluir";

    deleteButton.addEventListener("click", () => {

        const index = tasks.indexOf(taskText);

        if (index > -1) {
            tasks.splice(index, 1);
        }

        saveTasks();

        li.remove();

    });

    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

}

addButton.addEventListener("click", () => {

    const taskText = taskInput.value;


    if (taskText === "") {
        return;
    }

    tasks.push(taskText);

    saveTasks();

    createTask(taskText)

    taskInput.value = "";
});

const savedTasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

tasks = savedTasks;

tasks.forEach(task => {

    createTask(task);

});