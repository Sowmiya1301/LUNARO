import mongoose from "mongoose";

const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Pending", "In Progress", "Completed"];

export function validateTask(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.title !== undefined) {
    const title = typeof body.title === "string" ? body.title.trim() : "";
    if (!title) errors.push("title is required");
    if (data.title && data.title.length > 120)
      errors.push("title must be 120 characters or fewer");
    data.title = title;
  }

  if (body.priority !== undefined && !PRIORITIES.includes(body.priority)) {
    errors.push(`priority must be one of: ${PRIORITIES.join(", ")}`);
  }
  if (body.status !== undefined && !STATUSES.includes(body.status)) {
    errors.push(`status must be one of: ${STATUSES.join(", ")}`);
  }
  if (body.dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(body.dueDate)) {
    errors.push("dueDate must look like 2026-10-25");
  }

  // project is a project id, or empty/null for "no project"
  if (body.project !== undefined) {
    if (body.project && !mongoose.isValidObjectId(body.project)) {
      errors.push("project must be a valid id");
    }
    data.project = body.project || null;
  }

  for (const key of ["description", "priority", "status", "dueDate"]) {
    if (body[key] !== undefined) data[key] = body[key];
  }

  return { errors, data };
}
