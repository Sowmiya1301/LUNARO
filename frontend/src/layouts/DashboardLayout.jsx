import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { FiX } from "react-icons/fi";
import { useTasks } from "../context/TasksContext";
import { useProjects } from "../context/ProjectsContext";

function DashboardLayout() {
  const tasksCtx = useTasks();
  const projectsCtx = useProjects();
  const loading = tasksCtx.loading || projectsCtx.loading;
  const loadError = tasksCtx.loadError || projectsCtx.loadError;
  const { notice, setNotice } = tasksCtx;
  const retry = () => {
    tasksCtx.reload();
    projectsCtx.reload();
  };
  return (
    <div className="flex min-h-screen bg-app">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 pt-5">
          {notice && (
            <div
              role="alert"
              className="mb-4 flex items-center justify-between rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-danger"
            >
              <span>{notice}</span>
              <button onClick={retry} aria-label="Dismiss">
                <FiX size={16} />
              </button>
            </div>
          )}

          {loadError ? (
            <div className="mt-16 flex flex-col items-center gap-3 text-center">
              <p className="text-sm font-semibold text-danger">{loadError}</p>
              <button
                onClick={reload}
                className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white"
              >
                Try again
              </button>
            </div>
          ) : loading ? (
            <p className="mt-16 text-center text-sm font-medium text-ink-muted">
              Loading your tasks...
            </p>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
