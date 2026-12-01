import * as taskService from "../services/taskService.js";
import { validateTask } from "../validators/taskValidator.js";

const missingProject = async (userId, data) =>
  data.project && !(await taskService.projectExists(userId, data.project));

export const getTasks = async (req, res) => {
  res.json(await taskService.getAllTasks(req.userId));
};

export const getTask = async (req, res) => {
  const task = await taskService.getTaskById(req.userId, req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
};

export const createTask = async (req, res) => {
  const { errors, data } = validateTask(req.body ?? {});
  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }
  if (await missingProject(req.userId, data)) {
    return res
      .status(400)
      .json({
        message: "Validation failed",
        errors: ["project does not exist"],
      });
  }
  const task = await taskService.createTask(req.userId, data);
  res.status(201).json(task);
};

export const updateTask = async (req, res) => {
  const { errors, data } = validateTask(req.body ?? {}, { partial: true });
  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }
  if (Object.keys(data).length === 0) {
    return res.status(400).json({ message: "Nothing to update" });
  }
  if (await missingProject(req.userId, data)) {
    return res
      .status(400)
      .json({
        message: "Validation failed",
        errors: ["project does not exist"],
      });
  }
  const task = await taskService.updateTask(req.userId, req.params.id, data);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
};

export const deleteTask = async (req, res) => {
  const task = await taskService.deleteTask(req.userId, req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.status(204).send();
};
