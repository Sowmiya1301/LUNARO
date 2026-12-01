const COLORS = [
  "bg-primary",
  "bg-neutral-950",
  "bg-orange",
  "bg-purple",
  "bg-emerald-600",
];

export function validateProject(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.title !== undefined) {
    const title = typeof body.title === "string" ? body.title.trim() : "";
    if (!title) errors.push("title is required");
    data.title = title;
    if (data.title && data.title.length > 80)
      errors.push("title must be 80 characters or fewer");
    if (typeof body.description === "string" && body.description.length > 300) {
      errors.push("description must be 300 characters or fewer");
    }
  }
  if (body.color !== undefined && !COLORS.includes(body.color)) {
    errors.push("color is not one of the allowed colors");
  }
  if (body.dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(body.dueDate)) {
    errors.push("dueDate must look like 2026-10-25");
  }

  if (body.description !== undefined) data.description = body.description;
  if (body.color !== undefined) data.color = body.color;
  if (body.dueDate !== undefined) data.dueDate = body.dueDate;

  return { errors, data };
}
