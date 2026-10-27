import { randomUUID } from "node:crypto";

// Temporary storage
const tasks = [
  {
    id: randomUUID(),
    title: "Review pull requests",
    description: "",
    project: "Task Management App",
    priority: "High",
    status: "Completed",
    dueDate: "2026-10-25",
  },
  {
    id: randomUUID(),
    title: "Write API documentation",
    description: "",
    project: "Task Management App",
    priority: "Low",
    status: "Pending",
    dueDate: "2026-10-26",
  },
];

export const getAllTasks = () => tasks;

export const createTask = (data) => {
  const task = {
    id: randomUUID(),
    description: "",
    project: "No project",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
    ...data,
  };
  tasks.push(task);
  return task;
};
