import { createContext, useContext, useEffect, useState } from "react";
import * as taskApi from "../services/taskService";
import { toKey } from "../utils/date";

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [notice, setNotice] = useState(""); // errors from tick / delete

  // load tasks from the server (and again whenever reloadKey changes)
  useEffect(() => {
    let ignore = false;
    taskApi
      .getTasks()
      .then((data) => {
        if (!ignore) setTasks(data);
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
  const addTask = async (form) => {
    const task = await taskApi.createTask(form);
    setTasks((prev) => [task, ...prev]);
  };

  const updateTask = async (id, changes) => {
    const task = await taskApi.updateTask(id, changes);
    setTasks((prev) => prev.map((t) => (t.id === id ? task : t)));
  };

  // tick / delete have no form, so a failure shows a banner instead
  const toggleTask = async (id) => {
    const current = tasks.find((t) => t.id === id);
    if (!current) return;
    try {
      await updateTask(id, {
        status: current.status === "Completed" ? "Pending" : "Completed",
      });
    } catch (err) {
      setNotice(err.message);
    }
  };

  const deleteTask = async (id) => {
    try {
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setNotice(err.message);
    }
  };

  // Local only for now. Projects move to the database on Day 5.
  const renameTaskProject = (oldName, newName) =>
    setTasks((prev) =>
      prev.map((t) => (t.project === oldName ? { ...t, project: newName } : t)),
    );

  const todayTasks = tasks.filter((t) => t.dueDate === toKey());

  return (
    <TasksContext.Provider
      value={{
        tasks,
        todayTasks,
        loading,
        loadError,
        notice,
        setNotice,
        reload,
        addTask,
        updateTask,
        toggleTask,
        deleteTask,
        renameTaskProject,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used inside TasksProvider");
  return ctx;
}
