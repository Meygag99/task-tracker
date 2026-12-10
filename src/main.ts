const tasks: string[] = [
  "Learn TypeScript",
  "Practice CSS",
  "Learn Git",
  "Update portfolio",
  "Read documentation",
];

function taskExists(title: string): boolean {
  const normalizedTitle = title.trim().toLowerCase();
  return tasks.some((task) => task.toLowerCase() === normalizedTitle);
}

function addTask(title: string): void {
  const trimmedTitle = title.trim();

  if (trimmedTitle === "") {
    console.log("Task title cannot be empty!");
    return;
  }

  if (taskExists(trimmedTitle)) {
    console.log("Task already exists!");
    return;
  }

  tasks.push(trimmedTitle);
  console.log(`Task added: ${trimmedTitle}`);
}

function removeTask(title: string): void {
  const index = tasks.indexOf(title);

  if (index === -1) {
    console.log("Task not found!");
    return;
  }

  tasks.splice(index, 1);
  console.log(`Task removed: ${title}`);
}

function getTaskCount(taskList: string[] = tasks): number {
  return taskList.length;
}

function searchTasks(query: string): string[] {
  const normalizedQuery = query.toLowerCase();
  return tasks.filter((task) => task.toLowerCase().includes(normalizedQuery));
}

function getSortedTasks(): string[] {
  return [...tasks].sort((a, b) => a.localeCompare(b));
}

function displayTasks(taskList: string[] = tasks): void {
  console.log(`
================================
          TASK TRACKER
================================
`);

  if (getTaskCount(taskList) === 0) {
    console.log("No tasks available.");
  } else {
    taskList.forEach((task, index) => {
      console.log(`${index + 1}. ${task}`);
    });
  }

  console.log(`
--------------------------------
Total tasks: ${getTaskCount(taskList)}
================================
`);
}

function getBackup(): string[] {
  return [...tasks];
}

function clearTasks(): void {
  tasks.splice(0, tasks.length);
  console.log("All tasks removed!");
}

function getTaskTitles(): string[] {
  return tasks.map((task) => task.toUpperCase());
}

function getTaskTitleLengths(): number[] {
  return tasks.map((task) => task.length);
}

function hasLongTasks(minLength: number): boolean {
  return tasks.some((task) => task.length > minLength);
}

function getTotalCharacters(): number {
  return tasks.reduce((total, task) => total + task.length, 0);
}

addTask("Learn React");
addTask("Learn React");
addTask("learn react");
addTask("");
addTask("   ");
addTask("  Learn Python  ");

removeTask("Practice CSS");
removeTask("Learn Java");

console.log("Exists 'Learn Git':", taskExists("Learn Git"));
console.log("Exists 'Learn Java':", taskExists("Learn Java"));

displayTasks();
console.log(`Total tasks: ${getTaskCount()}`);

console.log("\n--- Search: 'learn' ---");
displayTasks(searchTasks("learn"));
console.log("Search 'LEARN':", searchTasks("LEARN"));
console.log("Search 'css':", searchTasks("css"));
console.log("Search 'portfolio':", searchTasks("portfolio"));
console.log("Search 'something':", searchTasks("something"));

const sortedTasks = getSortedTasks();
console.log("Original tasks:", tasks);
console.log("Sorted tasks:", sortedTasks);
displayTasks(sortedTasks);

const backupTasks = getBackup();
backupTasks.push("Backup task");
console.log("Original tasks:", tasks);
console.log("Backup tasks:", backupTasks);

console.log("\nUppercase titles:", getTaskTitles());
console.log("Title lengths:", getTaskTitleLengths());
console.log("Has tasks longer than 20 chars:", hasLongTasks(20));
console.log("Total characters:", getTotalCharacters());

clearTasks();
displayTasks();

addTask("Learn TypeScript");
addTask("Learn Git");
displayTasks();
