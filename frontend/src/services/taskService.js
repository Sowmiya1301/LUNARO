import { request } from "./api";

export const getTasks = () => request("/tasks");
export const createTask = (task) =>
  request("/tasks", { method: "POST", body: task });
export const updateTask = (id, changes) =>
  request(`/tasks/${id}`, { method: "PUT", body: changes });
export const deleteTask = (id) => request(`/tasks/${id}`, { method: "DELETE" });
