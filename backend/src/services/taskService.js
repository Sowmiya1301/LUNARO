import Task from "../models/Task.js";
import Project from "../models/Project.js";

export const getAllTasks = () => Task.find().sort({ createdAt: -1 });

export const getTaskById = (id) => Task.findById(id);

export const createTask = (data) => Task.create(data);

export const updateTask = (id, data) =>
  Task.findByIdAndUpdate(id, data, { new: true, runValidators: true });

export const deleteTask = (id) => Task.findByIdAndDelete(id);
export const projectExists = (id) => Project.exists({ _id: id });
