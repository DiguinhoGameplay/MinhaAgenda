let tasks = [];

function saveTasks() {
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;
        span.classList.add("taskText");

        if (task.completed) {
            span.classList.add("completed");
        }

        const actions = document.createElement("div");
        actions.classList.add("actions");

        const completeBtn = document.createElement("button");
        completeBtn.textContent = "Concluído";
        completeBtn.classList.add("completeBtn");
        completeBtn.onclick = function () {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
        };

        const editBtn = document.createElement("button");
        editBtn.textContent = "Editar";
        editBtn.classList.add("editBtn");
        editBtn.onclick = function () {
            const newText = prompt("Editar tarefa:", task.text);
            if (newText && newText.trim() !== "") {
                tasks[index].text = newText.trim();
                renderTasks();
            }
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Excluir";
        deleteBtn.classList.add("deleteBtn");
        deleteBtn.onclick = function () {
            tasks.splice(index, 1);
            renderTasks();
        };

        actions.appendChild(completeBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);
    });
}

function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("A tarefa deve ter um título.");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });
    renderTasks();
    input.value = "";
}

document.getElementById("taskInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

renderTasks();