import "dotenv/config";
import mongoose from "mongoose";
import Task from "./models/Task.js";

// a date N days from today, as 'YYYY-MM-DD'
const day = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString("en-CA");
};

const tasks = [
  {
    title: "Weekly Meeting",
    project: "Marketing Website",
    priority: "Medium",
    status: "Completed",
    dueDate: day(0),
  },
  {
    title: "Review pull requests",
    project: "Task Management App",
    priority: "High",
    status: "Completed",
    dueDate: day(0),
  },
  {
    title: "Client Review & Feedback",
    project: "Portfolio Website",
    priority: "High",
    status: "Pending",
    dueDate: day(0),
  },
  {
    title: "Ideation Session",
    project: "Mobile App Redesign",
    priority: "Medium",
    status: "In Progress",
    dueDate: day(0),
  },
  {
    title: "Write API documentation",
    project: "Task Management App",
    priority: "Low",
    status: "Pending",
    dueDate: day(0),
  },
  {
    title: "Deploy to staging",
    project: "Task Management App",
    priority: "Medium",
    status: "Pending",
    dueDate: day(0),
  },
  {
    title: "Plan next sprint",
    project: "Marketing Website",
    priority: "Low",
    status: "Pending",
    dueDate: day(0),
  },
  {
    title: "Fix login bug",
    project: "Task Management App",
    priority: "High",
    status: "Completed",
    dueDate: day(-2),
  },
  {
    title: "Update project README",
    project: "Marketing Website",
    priority: "Low",
    status: "Pending",
    dueDate: day(-5),
  },
  {
    title: "Design dashboard UI",
    project: "Task Management App",
    priority: "Medium",
    status: "Pending",
    dueDate: day(1),
  },
  {
    title: "Project demo",
    project: "Portfolio Website",
    priority: "High",
    status: "Pending",
    dueDate: day(2),
  },
  {
    title: "Write first blog post",
    project: "Personal Blog",
    priority: "Medium",
    status: "Completed",
    dueDate: day(-10),
  },
  {
    title: "Set up blog layout",
    project: "Personal Blog",
    priority: "Low",
    status: "Completed",
    dueDate: day(-12),
  },
];

try {
  await mongoose.connect(process.env.MONGODB_URI);
  await Task.deleteMany({}); // WARNING: removes every task already in the database
  const created = await Task.insertMany(tasks);
  console.log(`Seeded ${created.length} tasks`);
} finally {
  await mongoose.disconnect();
}
