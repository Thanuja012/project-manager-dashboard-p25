let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${task.name}</span>
      <button onclick="toggleTask(${index})">${task.done ? "Undo" : "Done"}</button>
      <button onclick="deleteTask(${index})">Delete</button>
    `;
    list.appendChild(li);
  });
  updateAnalytics();
  updateChart();
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() !== "") {
    tasks.push({ name: input.value, done: false });
    input.value = "";
    renderTasks();
  }
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function clearStorage() {
  localStorage.clear();
  tasks = [];
  renderTasks();
}

function updateAnalytics() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.done).length;
  const pending = total - completed;
  document.getElementById("analytics").innerText =
    `Total Tasks: ${total}\nCompleted: ${completed}\nPending: ${pending}`;
}

let chart;
function updateChart() {
  const completed = tasks.filter(t => t.done).length;
  const pending = tasks.length - completed;
  const ctx = document.getElementById("taskChart").getContext("2d");
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Completed", "Pending"],
      datasets: [{
        data: [completed, pending],
        backgroundColor: ["#2ecc71", "#e74c3c"]
      }]
    }
  });
}

renderTasks();
