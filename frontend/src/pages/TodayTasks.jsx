import { useState } from "react";
import { FiPlus, FiCheckSquare } from "react-icons/fi";
import { useTasks } from "../context/TasksContext";
import { toKey } from "../utils/date";
import { ROW_GRID } from "../utils/taskStyles";
import EmptyState from "../components/EmptyState";
import TaskRow from "../components/TaskRow";
import TaskModal from "../components/TaskModel";
import ConfirmDialog from "../components/ConfirmDialog";

function TodayTasks() {
  const { todayTasks, toggleTask, deleteTask } = useTasks();

  // which popup is open
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const isDone = (t) => t.status === "Completed";
  const doneCount = todayTasks.filter(isDone).length;
  const openCount = todayTasks.length - doneCount;

  // open tasks first, finished ones at the bottom
  const sorted = [...todayTasks].sort(
    (a, b) => Number(isDone(a)) - Number(isDone(b)),
  );

  const dateLabel = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="flex flex-col gap-5 px-8">
      {/* title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[26px] font-extrabold text-ink">
            Today&apos;s Task
          </h2>
          <p className="mt-1 text-sm font-medium text-ink-muted">
            {/* {dateLabel} */}
            {todayTasks.length > 0 &&
              ` · ${openCount} open · ${doneCount} done`}
          </p>
        </div>
        <button
          onClick={() => setCreating(true)}
          className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:opacity-90"
        >
          <FiPlus size={18} />
          New Task
        </button>
      </div>

      {todayTasks.length === 0 ? (
        <EmptyState
          icon={FiCheckSquare}
          title="Nothing planned for today"
          text="Tasks with today's due date show up here."
          action={
            <button
              onClick={() => setCreating(true)}
              className="mt-1 flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white"
            >
              <FiPlus size={16} />
              New Task
            </button>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-[20px] border border-line bg-white">
          <div
            className={`${ROW_GRID} h-11 bg-[#f8f9fc] text-[11px] font-semibold tracking-wider text-ink-faint`}
          >
            <span />
            <span>TASK</span>
            <span>PRIORITY</span>
            <span>STATUS</span>
            <span>DUE DATE</span>
            <span>ACTIONS</span>
          </div>

          {sorted.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onEdit={setEditing}
              onDelete={setDeleting}
            />
          ))}

          <div className="border-t border-line px-6 py-3.5 text-[13px] font-medium text-ink-muted">
            {todayTasks.length} {todayTasks.length === 1 ? "task" : "tasks"} due
            today
          </div>
        </div>
      )}

      {creating && (
        <TaskModal defaultDate={toKey()} onClose={() => setCreating(false)} />
      )}
      {editing && <TaskModal task={editing} onClose={() => setEditing(null)} />}
      {deleting && (
        <ConfirmDialog
          title="Delete this task?"
          message={`"${deleting.title}" will be removed permanently.`}
          onCancel={() => setDeleting(null)}
          onConfirm={() => {
            deleteTask(deleting.id);
            setDeleting(null);
          }}
        />
      )}
    </div>
  );
}

export default TodayTasks;
