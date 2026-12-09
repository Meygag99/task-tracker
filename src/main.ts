const tasks: string[] = [
  "Learn TypeScript",
  "Practice CSS",
  "Learn Git",
  "Update portfolio",
  "Read documentation",
];

console.log("Initial tasks:", tasks);

const newTask = "Learn React";

if (tasks.includes(newTask)) {
  console.log("Task already exists!");
} else {
  tasks.push(newTask);
  console.log(`Task added: ${newTask}`);
}

const taskToRemove = "Practice CSS";
const removeIndex = tasks.indexOf(taskToRemove);

if (removeIndex !== -1) {
  tasks.splice(removeIndex, 1);
  console.log(`Task removed: ${taskToRemove}`);
} else {
  console.log("Task not found!");
}

const searchTask = "Learn Git";

console.log(`Search: ${searchTask}`);
if (tasks.includes(searchTask)) {
  console.log("Result: Task found!");
} else {
  console.log("Result: Task not found!");
}

console.log(`
================================
          TASK TRACKER
================================
`);

if (tasks.length === 0) {
  console.log("No tasks available.");
} else {
  for (let i = 0; i < tasks.length; i++) {
    console.log(`${i + 1}. ${tasks[i]}`);
  }
}

console.log(`
--------------------------------
Total tasks: ${tasks.length}
================================
`);

const backupTasks: string[] = [...tasks];
backupTasks.push("Learn Python");

console.log("Original tasks:");
console.log(tasks);

console.log("\nBackup tasks:");
console.log(backupTasks);
