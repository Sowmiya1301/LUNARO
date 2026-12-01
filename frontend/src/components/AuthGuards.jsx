import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { TasksProvider } from "../context/TasksContext";
import { ProjectsProvider } from "../context/ProjectsContext";

function Splash() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-app text-sm font-medium text-ink-muted">
      Loading...
    </div>
  );
}

// everything inside needs a logged-in user
export function RequireAuth() {
  const { user, checking } = useAuth();
  if (checking) return <Splash />;
  if (!user) return <Navigate to="/login" replace />;

  // the data providers only exist while logged in, so each login starts fresh
  return (
    <TasksProvider>
      <ProjectsProvider>
        <Outlet />
      </ProjectsProvider>
    </TasksProvider>
  );
}

// the login and register pages are for people who are NOT logged in yet
export function PublicOnly() {
  const { user, checking } = useAuth();
  if (checking) return <Splash />;
  if (user) return <Navigate to="/" replace />;
  return <Outlet />;
}
