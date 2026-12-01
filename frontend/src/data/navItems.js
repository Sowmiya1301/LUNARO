import {
  FiGrid,
  FiFolder,
  FiCheckSquare,
  FiList,
  FiCalendar,
  FiUsers,
} from "react-icons/fi";

export const navItems = [
  { id: "dashboard", label: "Dashboard", icon: FiGrid, path: "/" },
  { id: "projects", label: "Projects", icon: FiFolder, path: "/projects" },
  { id: "today", label: "Today's Task", icon: FiCheckSquare, path: "/today" },
  { id: "tasks", label: "All Tasks", icon: FiList, path: "/tasks" },
  // { id: "calendar", label: "Calendar", icon: FiCalendar, path: "/calendar" },
  // { id: "team", label: "Team", icon: FiUsers, path: "/team" },
];
