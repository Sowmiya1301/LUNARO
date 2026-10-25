import { FiCheckSquare, FiPlus } from "react-icons/fi";
import { stats } from "../data/stats";
import StatCard from "../components/StatCard";
import ProjectCard from "../components/ProjectCard";
import Calendar from "../components/Calender";
import { useState } from "react";
import TodayPanel from "../components/TodayPanel";
import { useTasks } from "../context/TasksContext";
import { toKey } from "../utils/date";
import { useProjects } from "../context/ProjectsContext";
import { Link } from "react-router-dom";
import ProjectModal from "../components/ProjectModal";

function Dashboard() {
  const [showToday, setShowToday] = useState(false);
  const { tasks, todayTasks } = useTasks();

  const { projects } = useProjects();
  const [showProjectModal, setShowProjectModal] = useState(false);

  const counts = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === "Pending").length,
    progrprogress: tasks.filter((t) => t.status === "In Progress").length,
    overdue: tasks.filter(
      (t) => t.status !== "Completed" && t.dueDate < toKey(),
    ).length,
    completed: tasks.filter((t) => t.status === "Completed").length,
  };
  const openToday = todayTasks.filter((t) => t.status !== "Completed").length;

  return (
    <div className="px-8 flex flex-col gap-6">
      {/* greeting */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[26px] font-extrabold text-ink">
            Good Morning, meow
          </h2>
          <p className="mt-1 text-sm font-medium text-ink-muted">
            You have {openToday} tasks due today and {counts.overdue} overdue
          </p>
        </div>
        <button
          className="flex items-center  gap-2 rounded-xl border border-line bg-primary px-4 py-2.5 text-sm font-semibold text-white"
          onClick={() => setShowToday(true)}
        >
          <FiCheckSquare size={18} className="text-white" />
          {/*Today's Task */}
          Today&apos;s Task
        </button>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-5">
        {stats.map((stat) => (
          <StatCard key={stat.id} {...stat} value={counts[stat.id]} />
        ))}
      </div>
      <section>
        <div className="mb-3.5 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-ink">Projects</h3>
            <p className="text-[13px] text-ink-muted">
              You have{" "}
              <span className="font-bold text-primary">{projects.length}</span>{" "}
              Projects
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/projects"
              className="text-[13px] font-semibold text-primary"
            >
              View all
            </Link>
            <button
              onClick={() => setShowProjectModal(true)}
              className="flex items-center gap-1.5 rounded-xl bg-primary-soft px-4 py-2.5 text-sm font-semibold text-primary"
            >
              <FiPlus size={16} />
              Add
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {projects.slice(0, 4).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
      <div>
        <Calendar />
      </div>
      {projects.slice(0, 4).map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
      ...
      {showProjectModal && (
        <ProjectModal onClose={() => setShowProjectModal(false)} />
      )}
      {showToday && <TodayPanel onClose={() => setShowToday(false)} />}
    </div>
  );
}

export default Dashboard;
