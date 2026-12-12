import { loadTasks, addTask, completeTask } from "./src/tasks.js";

const command = process.argv[2];
const argument = process.argv[3];

async function run() {
  try {
    if (command === "add") {
      const task = await addTask(argument);
      console.log(`Added: [${task.id}] ${task.title}`);
    } else if (command === "list") {
      const tasks = await loadTasks();
      if (tasks.length === 0) {
        console.log("No tasks found.");
        return;
      }
      for (const task of tasks) {
        const mark = task.completed ? "[x]" : "[ ]";
        console.log(`${mark} ${task.id}: ${task.title}`);
      }
    } else if (command === "complete") {
      const task = await completeTask(argument);
      console.log(`Completed: [${task.id}] ${task.title}`);
    } else {
      console.log('Usage: node index.js <add "title" | list | complete ID>');
    }
  } catch (error) {
    console.error("Error:", error.message);
  }
}

run();
