import { request } from "./api";

export const getProjects = () => request("/projects");
export const createProject = (project) =>
  request("/projects", { method: "POST", body: project });
export const updateProject = (id, changes) =>
  request(`/projects/${id}`, { method: "PUT", body: changes });
export const deleteProject = (id) =>
  request(`/projects/${id}`, { method: "DELETE" });
