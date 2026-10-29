import { FiCheck, FiClock } from "react-icons/fi";
import { useProjects } from "../context/ProjectsContext";

const priorityStyle = {
  High: "bg-red-100 text-red-600",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-green-100 text-green-700",
};

function TaskItem({ task, onToggle }) {
  const done = task.status === "Completed";
  const { getProject } = useProjects();
  const projectName = getProject(task.project)?.title ?? "No project";

  return (
    <div className="flex items-center gap-3 rounded-[14px] border border-line bg-white p-3.5">
      <button
        onClick={() => onToggle(task.id)}
        aria-label={done ? "Mark as not done" : "Mark as done"}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
          done
            ? "border-primary bg-primary text-white"
            : "border-slate-300 hover:border-primary"
        }`}
      >
        {done && <FiCheck size={14} strokeWidth={3} />}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={`truncate text-sm font-semibold ${done ? "text-ink-faint line-through" : "text-ink"}`}
        >
          {task.title}
        </p>
        <p className="text-xs font-medium text-ink-muted">{projectName}</p>
        <div className="mt-1 flex items-center gap-2">
          <span
            className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold ${priorityStyle[task.priority]}`}
          >
            {task.priority}
          </span>
          {/* {task.time && (
            <span className="flex items-center gap-1 text-xs font-medium text-ink-faint">
              <FiClock size={13} />
              {task.time}
            </span>
          )} */}
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
