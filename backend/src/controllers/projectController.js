import * as projectService from "../services/projectService.js";
import { validateProject } from "../validators/projectValidator.js";

export const getProjects = async (req, res) => {
  res.json(await projectService.getAllProjects());
};

export const createProject = async (req, res) => {
  const { errors, data } = validateProject(req.body ?? {});
  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }
  const project = await projectService.createProject(data);
  res.status(201).json(project);
};

export const updateProject = async (req, res) => {
  const { errors, data } = validateProject(req.body ?? {}, { partial: true });
  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }
  if (Object.keys(data).length === 0) {
    return res.status(400).json({ message: "Nothing to update" });
  }
  const project = await projectService.updateProject(req.params.id, data);
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json(project);
};

export const deleteProject = async (req, res) => {
  const project = await projectService.deleteProject(req.params.id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.status(204).send();
};
