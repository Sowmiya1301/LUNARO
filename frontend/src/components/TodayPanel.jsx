import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiX, FiCheckCircle } from "react-icons/fi";
import { useTasks } from "../context/TasksContext";
import TaskItem from "./TaskItem";

function TodayPanel({ onClose }) {
  const { todayTasks, toggleTask } = useTasks();
  const openTasks = todayTasks.filter((t) => t.status !== "Completed");
  const doneCount = todayTasks.length - openTasks.length;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const dateLabel = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="fixed inset-0 z-50 bg-ink/40" onClick={onClose}>
      <aside
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="animate-slide-in absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-line px-6 py-6">
          <div>
            <h2 className="text-2xl font-extrabold text-ink">
              Today&apos;s Task
            </h2>
            <p className="mt-1 text-[13px] font-medium text-ink-muted">
              {dateLabel}
            </p>
            <p className="mt-3 text-[13px] font-semibold text-primary">
              {openTasks.length} open · {doneCount} done
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-line"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto p-6">
          {openTasks.length === 0 ? (
            todayTasks.length === 0 ? (
              <div className="mt-16 flex flex-col items-center gap-3 text-center">
                <p className="text-sm font-semibold text-ink">
                  Nothing due today
                </p>
                <p className="max-w-[260px] text-sm font-medium text-ink-muted">
                  Tasks with today&apos;s due date will appear here.
                </p>
                <Link
                  to="/tasks"
                  onClick={onClose}
                  className="mt-1 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Add a task
                </Link>
              </div>
            ) : (
              <div className="mt-16 flex flex-col items-center gap-3 text-center text-ink-muted">
                <FiCheckCircle size={40} className="text-success" />
                <p className="text-sm font-semibold">All done for today!</p>
              </div>
            )
          ) : (
            openTasks.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={toggleTask} />
            ))
          )}
        </div>

        <div className="border-t border-line p-4">
          <Link
            to="/today"
            onClick={onClose}
            className="block rounded-xl bg-primary-soft py-3 text-center text-sm font-semibold text-primary"
          >
            View all today&apos;s tasks
          </Link>
        </div>
      </aside>
    </div>
  );
}

export default TodayPanel;
