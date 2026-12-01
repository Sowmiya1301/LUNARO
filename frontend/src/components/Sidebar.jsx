import { NavLink } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import { navItems } from "../data/navItems";
import { useTasks } from "../context/TasksContext";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { todayTasks } = useTasks();
  const { logout } = useAuth();
  const todayOpen = todayTasks.filter((t) => t.status !== "Completed").length;

  return (
    <aside className="sticky top-0 flex h-screen w-70 shrink-0 flex-col overflow-y-auto border-r border-line bg-white px-5 py-6">
      {/* logo name */}
      <div className="flex flex-col items-center gap-0.5 text-center">
        <h1 className="logo text-2xl font-extrabold leading-none tracking-wide text-primary">
          LUNARO
        </h1>
        <p className="mt-1 text-[11px] text-ink-muted">
          Small Steps. Greater Things
        </p>
      </div>

      {/* menu */}
      <p className="mb-2 mt-8 font-semibold tracking-widest text-ink-faint">
        Menu
      </p>

      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-3 text-[15px] transition-colors ${
                  isActive
                    ? "bg-primary-soft font-semibold text-primary"
                    : "font-medium text-ink-muted hover:bg-app"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.label}</span>
              {item.id === "today" && todayOpen > 0 && (
                <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-white">
                  {todayOpen}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* bottom */}
      <div className="mt-auto flex flex-col gap-1 pt-6">
        <button
          onClick={logout}
          className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-[15px] font-medium text-danger hover:bg-red-50"
        >
          <FiLogOut size={20} />
          Log out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;