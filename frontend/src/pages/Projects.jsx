import { useState } from "react";
import { FiPlus, FiSearch, FiFolder } from "react-icons/fi";
import { useProjects } from "../context/ProjectsContext";
import { FilterSelect } from "../components/FormParts";
import EmptyState from "../components/EmptyState";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import ConfirmDialog from "../components/ConfirmDialog";

const TABS = ["All", "Active", "Completed"];

function Projects() {
  const { projects, deleteProject, getStats } = useProjects();

  // the user's choices
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("All");
  const [sort, setSort] = useState("Due date");

  // which popup is open
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const isCompleted = (p) => {
    const { total, done } = getStats(p);
    return total > 0 && done === total;
  };

  const counts = {
    All: projects.length,
    Active: projects.filter((p) => !isCompleted(p)).length,
    Completed: projects.filter(isCompleted).length,
  };

  const sorters = {
    "Due date": (a, b) =>
      (a.dueDate || "9999").localeCompare(b.dueDate || "9999"),
    Name: (a, b) => a.title.localeCompare(b.title),
    Progress: (a, b) => getStats(b).progress - getStats(a).progress,
  };

  const visible = projects
    .filter((p) =>
      tab === "All"
        ? true
        : tab === "Completed"
          ? isCompleted(p)
          : !isCompleted(p),
    )
    .filter((p) => p.title.toLowerCase().includes(search.trim().toLowerCase()))
    .sort(sorters[sort]);

  return (
    <div className="px-8 flex flex-col gap-5">
      {/* title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[26px] font-extrabold text-ink">Projects</h2>
          <p className="mt-1 text-sm font-medium text-ink-muted">
            You have{" "}
            <span className="font-bold text-primary">{projects.length}</span>{" "}
            {projects.length === 1 ? "project" : "projects"}
          </p>
        </div>
        <button
          onClick={() => setCreating(true)}
          className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:opacity-90"
        >
          <FiPlus size={18} />
          New Project
        </button>
      </div>

      {projects.length === 0 ? (
        <EmptyState
          icon={FiFolder}
          title="No projects yet"
          text="Projects group related tasks and track their progress."
          action={
            <button
              onClick={() => setCreating(true)}
              className="mt-1 flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white"
            >
              <FiPlus size={16} />
              Create project
            </button>
          }
        />
      ) : (
        <>
          {/* search, tabs, sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-11 w-[380px] max-w-full items-center gap-2.5 rounded-xl border border-line bg-white px-3.5">
              <FiSearch size={18} className="text-ink-faint" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects..."
                className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-ink-faint"
              />
            </div>

            <div className="flex gap-2">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] ${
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
                        : "bg-[#eef0f4] text-slate-600"
                    }`}
                  >
                    {counts[t]}
                  </span>
                </button>
              ))}
            </div>

            <div className="ml-auto">
              <FilterSelect value={sort} onChange={setSort}>
                <option value="Due date">Sort: Due date</option>
                <option value="Name">Sort: Name</option>
                <option value="Progress">Sort: Progress</option>
              </FilterSelect>
            </div>
          </div>

          {/* grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onEdit={setEditing}
                onDelete={setDeleting}
              />
            ))}

            <button
              onClick={() => setCreating(true)}
              className="flex min-h-[212px] flex-col items-center justify-center gap-2.5 rounded-[20px] border-[1.5px] border-dashed border-[#b8c7f0] bg-[#f8faff] hover:bg-primary-soft/40"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <FiPlus size={22} strokeWidth={2.5} />
              </span>
              <span className="text-[15px] font-semibold text-primary">
                New Project
              </span>
              <span className="text-xs font-medium text-ink-muted">
                Create a project to group related tasks
              </span>
            </button>
          </div>

          {visible.length === 0 && (
            <p className="text-center text-sm font-medium text-ink-muted">
              No projects match your search.
            </p>
          )}
        </>
      )}

      {creating && <ProjectModal onClose={() => setCreating(false)} />}
      {editing && (
        <ProjectModal project={editing} onClose={() => setEditing(null)} />
      )}
      {deleting && (
        <ConfirmDialog
          title="Delete this project?"
          message={`"${deleting.title}" will be removed. Its tasks stay, but will show "No project".`}
          onCancel={() => setDeleting(null)}
          onConfirm={() => {
            deleteProject(deleting.id);
            setDeleting(null);
          }}
        />
      )}
    </div>
  );
}

export default Projects;
