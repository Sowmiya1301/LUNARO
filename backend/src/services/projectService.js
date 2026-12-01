import Project from "../models/Project.js";
import Task from "../models/Task.js";

export const getAllProjects = (userId) =>
  Project.find({ user: userId }).sort({ createdAt: 1 });

export const createProject = (userId, data) =>
  Project.create({ ...data, user: userId });

export const updateProject = (userId, id, data) =>
  Project.findOneAndUpdate({ _id: id, user: userId }, data, {
    new: true,
    runValidators: true,
  });

export const deleteProject = async (userId, id) => {
  const project = await Project.findOneAndDelete({ _id: id, user: userId });
  if (project)
    await Task.updateMany({ project: id, user: userId }, { project: null });
  return project;
};
