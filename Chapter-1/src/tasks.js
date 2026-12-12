import fs from "node:fs/promises";

const DEFAULT_FILE = "./tasks.json";

export async function loadTasks(filePath = DEFAULT_FILE) {
  try {
    const text = await fs.readFile(filePath, "utf-8");
    const data = JSON.parse(text);
    return Array.isArray(data.tasks) ? data.tasks : [];
  } catch (error) {
    if (error.code === "ENOENT") return []; // File does not exist yet
    throw error;
  }
}

export async function saveTasks(tasks, filePath = DEFAULT_FILE) {
  const payload = { tasks };
  await fs.writeFile(filePath, JSON.stringify(payload, null, 2));
}

export async function addTask(title, filePath = DEFAULT_FILE) {
  if (typeof title !== "string" || title.trim() === "") {
    throw new Error("Task title cannot be empty.");
  }

  const tasks = await loadTasks(filePath);
  const nextId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;

  const newTask = {
    id: nextId,
    title: title.trim(),
    completed: false
  };

  tasks.push(newTask);
  await saveTasks(tasks, filePath);
  return newTask;
}

export async function completeTask(id, filePath = DEFAULT_FILE) {
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    throw new Error("Task ID must be a positive number.");
  }

  const tasks = await loadTasks(filePath);
  const task = tasks.find((t) => t.id === numId);

  if (!task) {
    throw new Error(`Task with ID ${id} not found.`);
  }

  task.completed = true;
  await saveTasks(tasks, filePath);
  return task;
}
