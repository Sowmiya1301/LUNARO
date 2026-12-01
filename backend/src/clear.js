import "dotenv/config";
import mongoose from "mongoose";
import Task from "./models/Task.js";
import Project from "./models/Project.js";
import User from "./models/User.js";

const email = process.argv[2]?.trim().toLowerCase();

try {
  if (!email) throw new Error("Usage: npm run clear -- you@example.com");
  await mongoose.connect(process.env.MONGODB_URI);

  const user = await User.findOne({ email });
  if (!user) throw new Error(`No account for ${email}`);

  const tasks = await Task.deleteMany({ user: user._id });
  const projects = await Project.deleteMany({ user: user._id });
  console.log(
    `Removed ${tasks.deletedCount} tasks and ${projects.deletedCount} projects for ${email}`,
  );
} finally {
  await mongoose.disconnect();
}
