import * as taskService from "../services/taskService.js";
import { validateTask } from "../validators/taskValidator.js";

export const getTasks = (req, res) => {
  res.json(taskService.getAllTasks());
};

export const createTask = (req, res) => {
  const { errors, data } = validateTask(req.body ?? {});

  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }

  const task = taskService.createTask(data);
  res.status(201).json(task);
};
