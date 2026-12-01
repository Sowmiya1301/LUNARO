import Task from "../models/Task.js";
import Project from "../models/Project.js";

export const getAllTasks = (userId) =>
  Task.find({ user: userId }).sort({ createdAt: -1 });

export const getTaskById = (userId, id) =>
  Task.findOne({ _id: id, user: userId });

export const createTask = (userId, data) =>
  Task.create({ ...data, user: userId });

export const updateTask = (userId, id, data) =>
  Task.findOneAndUpdate({ _id: id, user: userId }, data, {
    new: true,
    runValidators: true,
  });

export const deleteTask = (userId, id) =>
  Task.findOneAndDelete({ _id: id, user: userId });

// a task may only point at one of the user's own projects
export const projectExists = (userId, id) =>
  Project.exists({ _id: id, user: userId });
