import {
  FiGrid,
  FiFolder,
  FiCheckSquare,
  FiList,
  FiCalendar,
  FiUsers,
} from "react-icons/fi";

export const navItems = [
  { id: "dashboard", label: "Dashboard", icon: FiGrid },
  { id: "projects", label: "Projects", icon: FiFolder },
  { id: "today", label: "Today's Task", icon: FiCheckSquare, badge: 7 },
  { id: "tasks", label: "All Tasks", icon: FiList },
  { id: "calendar", label: "Calendar", icon: FiCalendar },
  { id: "team", label: "Team", icon: FiUsers },
];
