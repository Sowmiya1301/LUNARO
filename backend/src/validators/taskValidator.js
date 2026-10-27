const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Pending", "In Progress", "Completed"];

// returns { errors, data }, where data holds only the fields we allow
export function validateTask(body) {
  const errors = [];

  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (!title) errors.push("title is required");

  if (body.priority !== undefined && !PRIORITIES.includes(body.priority)) {
    errors.push(`priority must be one of: ${PRIORITIES.join(", ")}`);
  }
  if (body.status !== undefined && !STATUSES.includes(body.status)) {
    errors.push(`status must be one of: ${STATUSES.join(", ")}`);
  }
  if (body.dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(body.dueDate)) {
    errors.push("dueDate must look like 2026-10-25");
  }

  const data = { title };
  for (const key of [
    "description",
    "project",
    "priority",
    "status",
    "dueDate",
  ]) {
    if (body[key] !== undefined) data[key] = body[key];
  }

  return { errors, data };
}
