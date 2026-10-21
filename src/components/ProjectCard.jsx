import { FiCalendar, FiCheckSquare } from "react-icons/fi";

const TOTAL_SEGMENTS = 5;

function ProjectCard({ title, color, progress, due, tasks }) {
  const filled = Math.round((progress / 100) * TOTAL_SEGMENTS);
  return (
    <div className={`flex flex-col gap-3.5 rounded-xl p-5 text-white ${color}`}>
      <h3 className="text-[17px] font-bold leading-snug">{title}</h3>
      <div className="flex justify-between text-sm font-medium">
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
      {/* tasks and due date */}
      <div className="flex items-center justify-between text-xs font-semibold">
        <div className="flex items-center gap-1.5">
          <FiCheckSquare size={15} />
          {tasks} tasks
        </div>
        <div className="flex items-center gap-1.5">
          <FiCalendar size={15} />
          {due}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
