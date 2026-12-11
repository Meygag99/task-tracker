type Task = {
  id: string;
  title: string;
  description?: string;
  priority: number;
  isCompleted: boolean;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: string;
};

const tasks: Task[] = [];

function validateTaskInput(
  title: string,
  priority: number,
  estimatedMinutes: number,
): boolean {
  if (title.trim() === "") {
    console.log("Error: Task title cannot be empty.");
    return false;
  }

  if (priority !== 1 && priority !== 2 && priority !== 3) {
    console.log("Error: Priority must be 1 (Low), 2 (Medium), or 3 (High).");
    return false;
  }

  if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
    console.log(
      "Error: Estimated time must be a finite number greater than 0.",
    );
    return false;
  }

  return true;
}

function addTask(
  title: string,
  priority: number,
  estimatedMinutes: number,
  description?: string,
): Task | undefined {
  const trimmedTitle = title.trim();

  if (!validateTaskInput(trimmedTitle, priority, estimatedMinutes)) {
    return undefined;
  }

  const trimmedDescription = description?.trim();

  const newTask: Task = {
    id: crypto.randomUUID(),
    title: trimmedTitle,
    ...(trimmedDescription ? { description: trimmedDescription } : {}),
    priority,
    isCompleted: false,
    estimatedMinutes,
    spentMinutes: 0,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  console.log(`Task added: "${newTask.title}"`);
  return newTask;
}

function getTasks(): Task[] {
  return tasks;
}

function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}

function updateTask(
  id: string,
  title: string,
  priority: number,
  estimatedMinutes: number,
  description?: string,
): void {
  const task = getTaskById(id);

  if (!task) {
    console.log(`Error: Task with ID "${id}" not found.`);
    return;
  }

  const trimmedTitle = title.trim();

  if (!validateTaskInput(trimmedTitle, priority, estimatedMinutes)) {
    return;
  }

  const trimmedDescription = description?.trim();

  task.title = trimmedTitle;
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;

  if (trimmedDescription) {
    task.description = trimmedDescription;
  } else {
    delete task.description;
  }

  console.log(`Task updated: "${task.title}"`);
}

function completeTask(id: string): void {
  const task = getTaskById(id);

  if (!task) {
    console.log(`Error: Task with ID "${id}" not found.`);
    return;
  }

  task.isCompleted = true;
  console.log(`Task completed: "${task.title}"`);
}

function reopenTask(id: string): void {
  const task = getTaskById(id);

  if (!task) {
    console.log(`Error: Task with ID "${id}" not found.`);
    return;
  }

  task.isCompleted = false;
  console.log(`Task reopened: "${task.title}"`);
}

function addSpentTime(id: string, minutes: number): void {
  const task = getTaskById(id);

  if (!task) {
    console.log(`Error: Task with ID "${id}" not found.`);
    return;
  }

  if (!Number.isFinite(minutes) || minutes <= 0) {
    console.log("Error: Spent minutes must be a finite number greater than 0.");
    return;
  }

  task.spentMinutes += minutes;
  console.log(
    `Added ${minutes} minutes to "${task.title}". Total spent: ${task.spentMinutes} minutes.`,
  );
}

function removeTask(id: string): void {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    console.log(`Error: Task with ID "${id}" not found.`);
    return;
  }

  const removedTask = tasks[index];
  tasks.splice(index, 1);

  if (removedTask) {
    console.log(`Task removed: "${removedTask.title}"`);
  }
}

function searchTasks(query: string): Task[] {
  const normalizedQuery = query.toLowerCase();
  return tasks.filter((task) =>
    task.title.toLowerCase().includes(normalizedQuery),
  );
}

function getCompletedTasks(): Task[] {
  return tasks.filter((task) => task.isCompleted);
}

function getPendingTasks(): Task[] {
  return tasks.filter((task) => !task.isCompleted);
}

function getSortedTasks(): Task[] {
  return [...tasks].sort((a, b) => a.title.localeCompare(b.title));
}

function getPriorityLabel(priority: number): string {
  switch (priority) {
    case 1:
      return "Low";
    case 2:
      return "Medium";
    case 3:
      return "High";
    default:
      return "Unknown";
  }
}

function getStatusLabel(isCompleted: boolean): string {
  return isCompleted ? "Completed" : "Not completed";
}

function getTaskCount(taskList: Task[] = tasks): number {
  return taskList.length;
}

function displayTasks(taskList: Task[] = tasks): void {
  console.log(`
================================
          TASK TRACKER
================================`);

  if (getTaskCount(taskList) === 0) {
    console.log("\nNo tasks available.");
  } else {
    taskList.forEach((task, index) => {
      const description = task.description ?? "No description provided";
      const remainingMinutes = Math.max(
        0,
        task.estimatedMinutes - task.spentMinutes,
      );
      const exceededMinutes = Math.max(
        0,
        task.spentMinutes - task.estimatedMinutes,
      );
      const formattedDate = new Date(task.createdAt).toLocaleDateString(
        "sv-SE",
      );

      console.log(`
${index + 1}. ${task.title}
--------------------------------
Description: ${description}
Priority: ${getPriorityLabel(task.priority)}
Status: ${getStatusLabel(task.isCompleted)}
Estimated time: ${task.estimatedMinutes} minutes
Spent time: ${task.spentMinutes} minutes
Remaining time: ${remainingMinutes} minutes`);

      if (exceededMinutes > 0) {
        console.log(`Exceeded time: ${exceededMinutes} minutes`);
      }

      console.log(`Created: ${formattedDate}`);
    });
  }

  console.log(`
================================
Total tasks: ${getTaskCount(taskList)}
================================
`);
}

function displayStatistics(): void {
  const totalTasks = getTaskCount();
  const completedCount = getTaskCount(getCompletedTasks());
  const pendingCount = getTaskCount(getPendingTasks());
  const completionRate =
    totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  console.log(`
================================
          STATISTICS
================================

Total tasks: ${totalTasks}
Completed: ${completedCount}
Pending: ${pendingCount}
Completion rate: ${completionRate}%

================================
`);
}

function getBackup(): Task[] {
  return tasks.map((task) => ({ ...task }));
}

displayTasks();
displayStatistics();

const task1 = addTask(
  "Learn TypeScript",
  3,
  60,
  "Practice TypeScript fundamentals",
);
const task2 = addTask("Practice CSS", 2, 45);
const task3 = addTask(
  "Learn Git",
  1,
  30,
  "Branches, commits, and pull requests",
);
const task4 = addTask("Build Portfolio", 3, 120, "Create responsive layout");
const task5 = addTask("Read Documentation", 1, 25);

addTask("", 2, 30);
addTask("   ", 2, 30);
addTask("Invalid priority", 5, 30);
addTask("Invalid time", 2, -10);
addTask("Infinite time", 2, Infinity);

displayTasks();

if (task1) {
  console.log("Found task by ID:", getTaskById(task1.id)?.title);
}
console.log("Find non-existent ID:", getTaskById("non-existent-id"));

if (task2) {
  updateTask(task2.id, "Practice CSS Grid & Flexbox", 3, 50);
  updateTask("non-existent-id", "Fail", 1, 10);
  updateTask(task2.id, "", 2, 30);
}

if (task1 && task3) {
  completeTask(task1.id);
  completeTask(task3.id);
  reopenTask(task3.id);
  completeTask("non-existent-id");
}

if (task1 && task2) {
  addSpentTime(task1.id, 70);
  addSpentTime(task2.id, 20);
  addSpentTime(task2.id, -5);
  addSpentTime("non-existent-id", 15);
}

displayTasks();

if (task5) {
  removeTask(task5.id);
  removeTask("non-existent-id");
}

console.log("--- Search: 'learn' ---");
displayTasks(searchTasks("learn"));
console.log("Search 'LEARN':", searchTasks("LEARN").length);
console.log("Search 'typescript':", searchTasks("typescript").length);
console.log("Search 'something else':", searchTasks("something else"));

console.log("--- Completed Tasks ---");
displayTasks(getCompletedTasks());

console.log("--- Pending Tasks ---");
displayTasks(getPendingTasks());

console.log("--- Sorted Tasks ---");
displayTasks(getSortedTasks());

displayStatistics();

const backupTasks = getBackup();
const firstBackupTask = backupTasks[0];
if (firstBackupTask) {
  firstBackupTask.title = "Modified backup task";
}

console.log("Original first task title:", getTasks()[0]?.title);
console.log("Backup first task title:", backupTasks[0]?.title);
