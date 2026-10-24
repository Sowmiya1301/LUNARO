import { createContext, useContext, useState } from "react";
import { projects as initialProjects } from "../data/projects";
import { useTasks } from "./TasksContext";

const ProjectsContext = createContext(null);

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState(initialProjects);
  const { tasks, renameTaskProject } = useTasks();

  const addProject = (form) =>
    setProjects((prev) => [...prev, { id: Date.now(), ...form }]);

  const updateProject = (id, changes) => {
    const old = projects.find((p) => p.id === id);
    if (old && changes.title && changes.title !== old.title) {
      renameTaskProject(old.title, changes.title);
    }
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...changes } : p)),
    );
  };

  const deleteProject = (id) => {
    const old = projects.find((p) => p.id === id);
    if (old) renameTaskProject(old.title, "No project");
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  // numbers are derived from the tasks, never stored
  const getStats = (project) => {
    const mine = tasks.filter((t) => t.project === project.title);
    const done = mine.filter((t) => t.status === "Completed").length;
    const total = mine.length;
    return {
      total,
      done,
      progress: total ? Math.round((done / total) * 100) : 0,
    };
  };

  return (
    <ProjectsContext.Provider
      value={{ projects, addProject, updateProject, deleteProject, getStats }}
    >
      {children}
    </ProjectsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProjects() {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error("useProjects must be used inside ProjectsProvider");
  return ctx;
}
