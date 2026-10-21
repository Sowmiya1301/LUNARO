import { FiAlertCircle, FiCheckCircle, FiClock, FiLayers, FiLoader } from "react-icons/fi";

export const stats = [
  {
    id: "total",
    label: "Total Tasks",
    value: 35,
    icon: FiLayers,
    color: "bg-primary-soft text-primary",
  },
  {
    id: "pending",
    label: "Pending",
    value: 12,
    icon: FiClock,
    color: "bg-amber-100 text-amber-600",
  },
  {
    id: "progress",
    label: "In Progress",
    value: 9,
    icon: FiLoader,
    color: "bg-violet-100 text-violet-600",
  },
  {
    id: "overdue",
    label: "Overdue",
    value: 4,
    icon: FiAlertCircle,
    color: "bg-red-100 text-red-500",
  },
  {
    id: "completed",
    label: "Completed",
    value: 35,
    icon: FiCheckCircle,
    color: "bg-green-100 text-green-600",
  },
];
