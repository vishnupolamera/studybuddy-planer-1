// 1) Replace these two values with your Supabase Project URL and anon/publishable key.
const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const $ = (id) => document.getElementById(id);
let tasks = [];
let currentFilter = "all";

const today = new Date();
$("today").textContent = today.toLocaleDateString("en-IN", {
  weekday: "long", day: "numeric", month: "long", year: "numeric"
});
$("dateInput").value = today.toISOString().slice(0, 10);

async function loadTasks() {
  const { data, error } = await db
    .from("study_tasks")
    .select("id, title, subject, due_date, done")
    .order("created_at", { ascending: false });

  if (error) {
    alert("Could not load tasks: " + error.message);
    return;
  }
  tasks = data || [];
  render();
}

function render() {
  const completed = tasks.filter(t => t.done).length;
  const pending = tasks.length - completed;
  const percent = tasks.length ? Math.round(completed / tasks.length * 100) : 0;

  $("totalTasks").textContent = tasks.length;
  $("completedTasks").textContent = completed;
  $("pendingTasks").textContent = pending;
  $("progressText").textContent = percent + "%";
  $("taskCount").textContent = tasks.length + " tasks";
  $("ringValue").textContent = percent + "%";
  $("progressRing").style.background = `conic-gradient(#6c63e8 ${percent * 3.6}deg,#eeeef5 0deg)`;
  $("progressCaption").textContent = tasks.length
    ? `${completed} of ${tasks.length} tasks completed. Keep going!`
    : "Every small step makes a difference.";

  const shown = tasks.filter(t => currentFilter === "all" ||
    (currentFilter === "completed" ? t.done : !t.done));
  $("taskList").innerHTML = "";

  if (!shown.length) {
    $("taskList").innerHTML = '<div class="empty">No tasks here yet. Add a task to get started.</div>';
    return;
  }

  shown.forEach(task => {
    const row = document.createElement("div");
    row.className = "task-item" + (task.done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark task complete");
    checkbox.addEventListener("change", () => updateTask(task.id, checkbox.checked));

    const info = document.createElement("div");
    info.className = "task-info";
    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;
    const meta = document.createElement("span");
    meta.className = "task-meta";
    meta.textContent = task.subject + " · Due " + new Date(task.due_date + "T00:00:00")
      .toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    info.append(title, meta);

    const del = document.createElement("button");
    del.className = "delete-btn";
    del.textContent = "Delete";
    del.addEventListener("click", () => deleteTask(task.id));

    row.append(checkbox, info, del);
    $("taskList").append(row);
  });
}

async function addTask(title, subject, dueDate) {
  const { error } = await db.from("study_tasks").insert([
    { title, subject, due_date: dueDate, done: false }
  ]);
  if (error) {
    alert("Could not add task: " + error.message);
    return;
  }
  await loadTasks();
}

async function updateTask(id, done) {
  const { error } = await db.from("study_tasks").update({ done }).eq("id", id);
  if (error) {
    alert("Could not update task: " + error.message);
    await loadTasks();
    return;
  }
  await loadTasks();
}

async function deleteTask(id) {
  const { error } = await db.from("study_tasks").delete().eq("id", id);
  if (error) {
    alert("Could not delete task: " + error.message);
    return;
  }
  await loadTasks();
}

$("taskForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = $("taskInput").value.trim();
  const subject = $("subjectInput").value;
  const dueDate = $("dateInput").value;
  if (!title || !dueDate) return;

  await addTask(title, subject, dueDate);
  $("taskInput").value = "";
});

document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  render();
}));

loadTasks();
