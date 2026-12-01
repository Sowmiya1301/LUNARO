import { useState } from "react";
import { FiPlus, FiSearch, FiList } from "react-icons/fi";
import EmptyState from "../components/EmptyState";
import { useTasks } from "../context/TasksContext";
import { useProjects } from "../context/ProjectsContext";
import { toKey } from "../utils/date";
import { ROW_GRID } from "../utils/taskStyles";
import TaskRow from "../components/TaskRow";
import TaskModal from "../components/TaskModel";
import ConfirmDialog from "../components/ConfirmDialog";
import { FilterSelect } from "../components/FormParts";

const TABS = ["All", "Pending", "In Progress", "Completed", "Overdue"];

function AllTasks() {
  const { projects } = useProjects();
  const { tasks, toggleTask, deleteTask } = useTasks();

  // the user's choices (this is all we store)
  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");
  const [project, setProject] = useState("All");
  const [due, setDue] = useState("Any");

  // which popup is open
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const today = toKey();
  const weekEnd = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return toKey(d);
  })();

  const isOverdue = (t) =>
    t.status !== "Completed" && t.dueDate && t.dueDate < today;

  const counts = {
    All: tasks.length,
    Pending: tasks.filter((t) => t.status === "Pending").length,
    "In Progress": tasks.filter((t) => t.status === "In Progress").length,
    Completed: tasks.filter((t) => t.status === "Completed").length,
    Overdue: tasks.filter(isOverdue).length,
  };

  // everything below is computed from the choices above
  const matchesTab = (t) =>
    tab === "All" ? true : tab === "Overdue" ? isOverdue(t) : t.status === tab;
  const matchesSearch = (t) =>
    t.title.toLowerCase().includes(search.trim().toLowerCase());
  const matchesPriority = (t) => priority === "All" || t.priority === priority;
  const matchesProject = (t) => project === "All" || t.project === project;
  const matchesDue = (t) =>
    due === "Any"
      ? true
      : due === "Today"
        ? t.dueDate === today
        : t.dueDate >= today && t.dueDate <= weekEnd;

  const visible = tasks
    .filter(
      (t) =>
        matchesTab(t) &&
        matchesSearch(t) &&
        matchesPriority(t) &&
        matchesProject(t) &&
        matchesDue(t),
    )
    .sort((a, b) => (a.dueDate || "9999").localeCompare(b.dueDate || "9999"));

  const hasFilters =
    tab !== "All" ||
    search ||
    priority !== "All" ||
    project !== "All" ||
    due !== "Any";
  const clearAll = () => {
    setTab("All");
    setSearch("");
    setPriority("All");
    setProject("All");
    setDue("Any");
  };

  return (
    <div className="flex flex-col gap-5 px-8">
      {/* title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[26px] font-extrabold text-ink">All Tasks</h2>
          <p className="mt-1 text-sm font-medium text-ink-muted">
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"} in total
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

      {tasks.length === 0 ? (
        <EmptyState
          icon={FiList}
          title="No tasks yet"
          text="Create your first task to start planning your work."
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
        <>
          {/* status tabs */}
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] ${
                  tab === t
                    ? "bg-primary-soft font-semibold text-primary"
                    : "border border-line bg-white font-medium text-ink-muted"
                }`}
              >
                {t}
                <span
                  className={`rounded-lg px-1.5 text-[11px] font-bold ${
                    tab === t
                      ? "bg-primary text-white"
                      : t === "Overdue"
                        ? "bg-red-100 text-red-600"
                        : "bg-[#eef0f4] text-slate-600"
                  }`}
                >
                  {counts[t]}
                </span>
              </button>
            ))}
          </div>

          {/* filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-11 w-[380px] max-w-full items-center gap-2.5 rounded-xl border border-line bg-white px-3.5">
              <FiSearch size={18} className="text-ink-faint" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks by title..."
                className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-ink-faint"
              />
            </div>

            <FilterSelect value={priority} onChange={setPriority}>
              <option value="All">All priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </FilterSelect>

            <FilterSelect value={project} onChange={setProject}>
              <option value="All">All projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </FilterSelect>

            <FilterSelect value={due} onChange={setDue}>
              <option value="Any">Any due date</option>
              <option value="Today">Today</option>
              <option value="Week">Next 7 days</option>
            </FilterSelect>

            {hasFilters && (
              <button
                onClick={clearAll}
                className="ml-auto text-[13px] font-semibold text-primary"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* table */}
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

            {visible.length === 0 ? (
              <p className="py-16 text-center text-sm font-medium text-ink-muted">
                No tasks match your filters.
              </p>
            ) : (
              visible.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onEdit={setEditing}
                  onDelete={setDeleting}
                />
              ))
            )}

            <div className="border-t border-line px-6 py-3.5 text-[13px] font-medium text-ink-muted">
              Showing {visible.length} of {tasks.length} tasks
            </div>
          </div>
        </>
      )}

      {creating && <TaskModal onClose={() => setCreating(false)} />}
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

export default AllTasks;
