import React from "react";
import { FiCheckSquare } from "react-icons/fi";
import { stats } from "../data/stats";
import StatCard from "../components/StatCard";

function Dashboard() {
  return (
    <div className="p-8 flex flex-col gap-6">
      {/* greeting */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[26px] font-extrabold text-ink">
            Good Morning, meow
          </h2>
          <p className="mt-1 text-sm font-medium text-ink-muted">
            You have 7 tasks due today and 4 overdue
          </p>
        </div>
        <button className="flex items-center  gap-2 rounded-xl border border-line bg-primary px-4 py-2.5 text-sm font-semibold text-white">
          <FiCheckSquare size={18} className="text-white" />
          {/*Today's Task */}
          Today&apos;s Task
        </button>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-5">
        {stats.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
