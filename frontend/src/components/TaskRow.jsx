import { FiCheck, FiEdit2, FiTrash2 } from "react-icons/fi";
import { formatDate, toKey } from "../utils/date";
import { priorityStyle, statusStyle, ROW_GRID } from "../utils/taskStyles";
import { useProjects } from "../context/ProjectsContext";

function TaskRow({ task, onToggle, onEdit, onDelete }) {
  const done = task.status === "Completed";
  const overdue = !done && task.dueDate && task.dueDate < toKey();
  const isToday = task.dueDate === toKey();
  const status = statusStyle[task.status];
  const { getProject } = useProjects();
  const projectName = getProject(task.project)?.title ?? "No project";

  return (
    <div className={`${ROW_GRID}  h-16 border-b border-line last:border-b-0`}>
      <button
        onClick={() => onToggle(task.id)}
        aria-label={done ? "Mark as not done" : "Mark as done"}
        className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
          done
            ? "border-primary bg-primary text-white"
            : "border-slate-300 hover:border-primary"
        }`}
      >
        {done && <FiCheck size={14} strokeWidth={3} />}
      </button>

      <div className="min-w-0">
        <p
          className={`truncate text-sm font-semibold ${done ? "text-ink-faint line-through" : "text-ink"}`}
        >
          {task.title}
        </p>
        <p className="truncate text-xs font-medium text-ink-muted">
          {task.projectName}
        </p>
      </div>

      <span
        className={`w-fit rounded-lg px-2.5 py-1 text-xs font-semibold ${priorityStyle[task.priority]}`}
      >
        {task.priority}
      </span>

      <span
        className={`flex w-fit items-center gap-1.5 rounded-full py-1 pl-2.5 pr-3 text-xs font-semibold ${status.pill}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
        {task.status}
      </span>

      <span
        className={`text-[13px] ${
          overdue
            ? "font-semibold text-danger"
            : isToday
              ? "font-semibold text-primary"
              : "font-medium text-ink-muted"
        }`}
      >
        {formatDate(task.dueDate)}
        {overdue && " · Overdue"}
      </span>

      <div className="flex gap-1.5">
        <button
          onClick={() => onEdit(task)}
          aria-label="Edit task"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink-muted hover:bg-app"
        >
          <FiEdit2 size={15} />
        </button>
        <button
          onClick={() => onDelete(task)}
          aria-label="Delete task"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-danger hover:bg-red-50"
        >
          <FiTrash2 size={15} />
        </button>
      </div>
    </div>
  );
}

export default TaskRow;
