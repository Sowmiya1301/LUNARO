import "dotenv/config";
import mongoose from "mongoose";
import Task from "./models/Task.js";
import Project from "./models/Project.js";

const day = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString("en-CA");
};

const projects = [
  {
    title: "Task Management App",
    description: "Plan, track and complete tasks across every project.",
    color: "bg-primary",
    dueDate: "2026-12-25",
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio built with React and Tailwind.",
    color: "bg-neutral-950",
    dueDate: "2026-11-12",
  },
  {
    title: "Mobile App Redesign",
    description: "New look and smoother flow for the mobile app.",
    color: "bg-orange",
    dueDate: "2027-01-30",
  },
  {
    title: "Marketing Website",
    description: "Landing page and campaign pages for launch.",
    color: "bg-purple",
    dueDate: "2026-11-05",
  },
  {
    title: "Personal Blog",
    description: "Weekly writing about learning to code.",
    color: "bg-emerald-600",
    dueDate: "2026-10-01",
  },
];

// `project` is a project title here; it is swapped for the real id below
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
  // WARNING: removes every task and project already in the database
  await Task.deleteMany({});
  await Project.deleteMany({});
  await Project.syncIndexes();

  const createdProjects = await Project.insertMany(projects);
  const idByTitle = Object.fromEntries(
    createdProjects.map((p) => [p.title, p._id]),
  );

  const createdTasks = await Task.insertMany(
    tasks.map((t) => ({ ...t, project: idByTitle[t.project] })),
  );
  console.log(
    `Seeded ${createdProjects.length} projects and ${createdTasks.length} tasks`,
  );
} finally {
  await mongoose.disconnect();
}
