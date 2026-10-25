import { createContext, useContext, useState } from "react";
import { tasks as initialTasks } from "../data/tasks";
import { toKey } from "../utils/date";
import { projects } from "../data/projects";

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "Completed" ? "Pending" : "Completed" }
          : t,
      ),
    );

  const addTask = (form) =>
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        color: "bg-primary",
        ...form,
        project: form.project || "No project",
      },
    ]);

  const todayTasks = tasks.filter((t) => t.dueDate === toKey());

  const updateTask = (id, changes) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...changes } : t)),
    );

  const deleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const renameTaskProject = (oldName, newName) =>
    setTasks((prev) =>
      prev.map((t) => (t.project === oldName ? { ...t, project: newName } : t)),
    );

  return (
    <TasksContext.Provider
      value={{
        tasks,
        todayTasks,
        toggleTask,
        addTask,
        updateTask,
        deleteTask,
        renameTaskProject,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used inside TasksProvider");
  return ctx;
}
