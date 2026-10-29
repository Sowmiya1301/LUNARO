import Project from "../models/Project.js";
import Task from "../models/Task.js";

export const getAllProjects = () => Project.find().sort({ createdAt: 1 });

export const createProject = (data) => Project.create(data);

export const updateProject = (id, data) =>
  Project.findByIdAndUpdate(id, data, { new: true, runValidators: true });

// deleting a project must not leave tasks pointing at something that no longer exists
export const deleteProject = async (id) => {
  const project = await Project.findByIdAndDelete(id);
  if (project) await Task.updateMany({ project: id }, { project: null });
  return project;
};
