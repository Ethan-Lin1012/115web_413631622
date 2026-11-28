const taskList = document.getElementById("task-list");
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const errorMsg = document.getElementById("error-msg");

function appendTask(task) {
  const li = document.createElement("li");
  li.textContent = task.title;
  taskList.appendChild(li);
}

async function loadTasks() {
  try {
    const res = await fetch("/api/tasks");
    if (!res.ok) {
      throw new Error("無法取得待辦清單");
    }
    const tasks = await res.json();
    taskList.textContent = "";
    for (const task of tasks) {
      appendTask(task);
    }
  } catch (err) {
    errorMsg.textContent = err.message;
  }
}

taskForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorMsg.textContent = "";

  const title = taskInput.value;

  try {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    const data = await res.json();
    if (!res.ok) {
      errorMsg.textContent = data.message || "新增失敗";
      return;
    }

    appendTask(data);
    taskInput.value = "";
  } catch (err) {
    errorMsg.textContent = "連線失敗，請稍後再試";
  }
});

loadTasks();
