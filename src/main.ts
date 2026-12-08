const appName = "Task Tracker";
const appVersion = "1.0.0";

const taskTitle = "Learn TypeScript";
const taskDescription = "Practice TypeScript fundamentals";
const priority: number = 3;
const estimatedMinutes: number = 60;
const spentMinutes: number = 20;
const isCompleted: boolean = false;

const displayTitle = taskTitle || "Untitled task";
const displayDescription = taskDescription || "No description provided";


let priorityLabel: string;

switch (priority) {
  case 1:
    priorityLabel = "Low";
    break;
  case 2:
    priorityLabel = "Medium";
    break;
  case 3:
    priorityLabel = "High";
    break;
  default:
    priorityLabel = "Unknown";
}


const statusLabel = isCompleted ? "Completed" : "Not completed";


let remainingMinutes = estimatedMinutes - spentMinutes;
let exceededMinutes = 0;

if (spentMinutes > estimatedMinutes) {
  remainingMinutes = 0;
  exceededMinutes = spentMinutes - estimatedMinutes;
}

const timeUsedPercent = (spentMinutes / estimatedMinutes) * 100;

console.log(`================================
${appName} – Version ${appVersion}
================================

Title: ${displayTitle}
Description: ${displayDescription}

Priority: ${priorityLabel}
Status: ${statusLabel}

--------------------------------
Time information
--------------------------------

Estimated time: ${estimatedMinutes} minutes
Spent time: ${spentMinutes} minutes
Remaining time: ${remainingMinutes} minutes
Exceeded time: ${exceededMinutes} minutes
Time used: ${timeUsedPercent}%

================================`);

// 9. Skapa varningsmeddelanden
if (priority === 3 && !isCompleted) {
  console.log("Warning: This task has high priority!");
}

if (spentMinutes > estimatedMinutes) {
  console.log("Warning: Estimated time exceeded!");
} else if (spentMinutes === estimatedMinutes && !isCompleted) {
  console.log("Warning: No estimated time remaining!");
}

if (isCompleted) {
  console.log("Great job! This task is completed.");
}
