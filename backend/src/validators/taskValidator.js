const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Pending", "In Progress", "Completed"];

// partial = true: used for updates, so only the fields that are sent are checked
export function validateTask(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.title !== undefined) {
    const title = typeof body.title === "string" ? body.title.trim() : "";
    if (!title) errors.push("title is required");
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
