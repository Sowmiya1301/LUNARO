import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { tasks } from "../data/tasks";
import { useTasks } from "../context/TasksContext";
import { useProjects } from "../context/ProjectsContext";

// 'YYYY-MM-DD'  LOCAL timezone
const toKey = (date) => date.toLocaleDateString("en-CA");

function getMonday(date) {
  const d = new Date(date);
  // Mon = 0 ... Sun = 6
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

function Calendar() {
  const [weekStart, setWeekStart] = useState(() => getMonday(new Date()));
  const todayKey = toKey(new Date());
  const { tasks } = useTasks();

  const { projects } = useProjects();
  const colorOf = (task) =>
    projects.find((p) => p.title === task.project)?.color ?? "bg-primary";

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return d;
  });

  const moveWeek = (weeks) => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + weeks * 7);
    setWeekStart(d);
  };

  const fmt = (d, opts) => d.toLocaleDateString("en-GB", opts);
  const rangeLabel = `${fmt(days[0], { day: "numeric", month: "short" })} – ${fmt(days[6], { day: "numeric", month: "short", year: "numeric" })}`;

  return (
    <section className="overflow-hidden rounded-[20px] border border-line bg-white">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-baseline gap-3">
          <h3 className="text-lg font-bold text-ink">Calendar</h3>
          <span className="text-[13px] font-medium text-ink-muted">
            {rangeLabel}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => moveWeek(-1)}
            aria-label="Previous week"
            className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] border border-line"
          >
            <FiChevronLeft size={18} />
          </button>
          <button
            onClick={() => moveWeek(1)}
            aria-label="Next week"
            className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] border border-line"
          >
            <FiChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 border-t border-line">
        {days.map((day) => {
          const key = toKey(day);
          const isToday = key === todayKey;
          const dayTasks = tasks.filter((t) => t.dueDate === key);

          return (
            <div
              key={key}
              className={`min-h-[260px] border-r border-line last:border-r-0 ${isToday ? "" : "bg-primary-soft/40"}`}
            >
              <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                <span
                  className={`text-xs font-medium ${isToday ? "text-primary" : "text-ink-faint"}`}
                >
                  {day.toLocaleDateString("en-US", { weekday: "short" })}
                </span>
                <span
                  className={`flex h-[30px] min-w-[30px] items-center justify-center rounded-full text-base font-semibold ${
                    isToday
                      ? "bg-primary text-sm font-bold text-white"
                      : "text-ink"
                  }`}
                >
                  {day.getDate()}
                </span>
              </div>

              <div className="flex flex-col gap-2 p-2.5">
                {dayTasks.map((t) => (
                  <div
                    key={t.id}
                    className={`rounded-[10px] px-2.5 py-2 text-white ${colorOf(t)}`}
                  >
                    <p className="text-xs font-semibold">{t.title}</p>
                    <p className="text-[11px] opacity-80">{t.project}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Calendar;
