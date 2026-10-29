import { createContext, useContext, useEffect, useState } from "react";
import * as projectApi from "../services/projectService";
import { useTasks } from "./TasksContext";

const ProjectsContext = createContext(null);

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const { tasks, setNotice, clearTaskProject } = useTasks();

  useEffect(() => {
    let ignore = false;
    projectApi
      .getProjects()
      .then((data) => {
        if (!ignore) setProjects(data);
      })
      .catch((err) => {
        if (!ignore) setLoadError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const reload = () => {
    setLoading(true);
    setLoadError("");
    setReloadKey((k) => k + 1);
  };

  // create / update throw on failure, so the modal can show the message
  const addProject = async (form) => {
    const project = await projectApi.createProject(form);
    setProjects((prev) => [...prev, project]);
  };

  const updateProject = async (id, changes) => {
    const project = await projectApi.updateProject(id, changes);
    setProjects((prev) => prev.map((p) => (p.id === id ? project : p)));
  };

  const deleteProject = async (id) => {
    try {
      await projectApi.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      clearTaskProject(id);
    } catch (err) {
      setNotice(err.message);
    }
  };

  // tasks only store a project id; this finds the project it points to
  const getProject = (id) => projects.find((p) => p.id === id) ?? null;

  // the numbers are derived from the tasks, never stored
  const getStats = (project) => {
    const mine = tasks.filter((t) => t.project === project.id);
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
      value={{
        projects,
        loading,
        loadError,
        reload,
        addProject,
        updateProject,
        deleteProject,
        getProject,
        getStats,
      }}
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
