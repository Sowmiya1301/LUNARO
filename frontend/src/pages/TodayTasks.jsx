import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { useTasks } from "../context/TasksContext";
import { toKey } from "../utils/date";
import TaskItem from "../components/TaskItem";
import TaskModal from "../components/TaskModel";

const FILTERS = ["All", "Open", "Done"];
const isDone = (t) => t.status === "Completed";

function TodayTasks() {
  const { todayTasks, toggleTask } = useTasks();
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const counts = {
    All: todayTasks.length,
    Open: todayTasks.filter((t) => !isDone(t)).length,
    Done: todayTasks.filter(isDone).length,
  };

  const visible = todayTasks.filter((t) =>
    filter === "All" ? true : filter === "Open" ? !isDone(t) : isDone(t),
  );

  const dateLabel = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="flex flex-col px-8 gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-[26px] font-extrabold text-ink">
            Today&apos;s Task
          </h2>
          <p className="mt-1 text-sm font-medium text-ink-muted">{dateLabel}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex gap-1.5 rounded-xl bg-white p-1 ring-1 ring-line">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] ${
                  filter === f
                    ? "bg-primary-soft font-semibold text-primary"
                    : "font-medium text-ink-muted"
                }`}
              >
                {f}
                <span className="text-[11px] font-bold">{counts[f]}</span>
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            <FiPlus size={16} />
            New Task
          </button>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line bg-white py-16 text-center text-sm font-medium text-ink-muted">
          No tasks here yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          {visible.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={toggleTask} />
          ))}
        </div>
      )}

      {showModal && (
        <TaskModal defaultDate={toKey()} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}

export default TodayTasks;
