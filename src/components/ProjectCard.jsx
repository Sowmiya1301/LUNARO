import { useState } from "react";
import {
  FiMoreHorizontal,
  FiCalendar,
  FiCheckSquare,
  FiCheck,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";
import { useProjects } from "../context/ProjectsContext";
import { formatDate } from "../utils/date";

const TOTAL_SEGMENTS = 5;

function ProjectCard({ project, onEdit, onDelete }) {
  const { getStats } = useProjects();
  const { total, done, progress } = getStats(project);
  const [menuOpen, setMenuOpen] = useState(false);

  const hasMenu = Boolean(onEdit && onDelete);
  const completed = total > 0 && done === total;
  const filled = Math.round((progress / 100) * TOTAL_SEGMENTS);

  return (
    <div
      className={`relative flex min-h-[212px] flex-col gap-3.5 overflow-hidden rounded-[20px] p-5 text-white ${project.color}`}
    >
      <div className="pointer-events-none absolute -right-10 -top-24 h-48 w-48 rounded-full bg-white/10" />

      <div className="relative flex items-start justify-between gap-2">
        <div className="flex flex-col items-start gap-1.5">
          <h3 className="text-[17px] font-bold leading-snug">
            {project.title}
          </h3>
          {completed && (
            <span className="flex items-center gap-1 rounded-full bg-white/25 py-0.5 pl-2 pr-2.5 text-[11px] font-semibold">
              <FiCheck size={12} strokeWidth={3} />
              Completed
            </span>
          )}
        </div>
        {hasMenu && (
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Project options"
            className="rounded-lg p-1 hover:bg-white/15"
          >
            <FiMoreHorizontal size={20} />
          </button>
        )}
      </div>

      <p className="relative line-clamp-2 text-[13px] font-medium text-white/80">
        {project.description}
      </p>

      <div className="relative mt-auto flex flex-col gap-3.5">
        <div>
          <div className="mb-2 flex justify-between text-xs font-medium">
            <span className="opacity-80">Progress</span>
            <span className="font-bold">{progress}%</span>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: TOTAL_SEGMENTS }).map((_, i) => (
              <div
                key={i}
                className={`h-[5px] flex-1 rounded-full bg-white ${i < filled ? "" : "opacity-35"}`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <FiCheckSquare size={15} />
            {done}/{total} tasks
          </div>
          <div className="flex items-center gap-1.5">
            <FiCalendar size={15} />
            {formatDate(project.dueDate)}
          </div>
        </div>
      </div>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute right-5 top-14 z-20 w-40 rounded-xl border border-line bg-white p-1.5 text-ink shadow-xl">
            <button
              onClick={() => {
                setMenuOpen(false);
                onEdit(project);
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-semibold hover:bg-app"
            >
              <FiEdit2 size={16} />
              Edit project
            </button>
            <button
              onClick={() => {
                setMenuOpen(false);
                onDelete(project);
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-semibold text-danger hover:bg-red-50"
            >
              <FiTrash2 size={16} />
              Delete project
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default ProjectCard;
