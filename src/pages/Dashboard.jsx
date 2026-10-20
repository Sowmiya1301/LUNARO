import React from "react";

function Dashboard() {
  return (
    <div>
      <h2 className="text-[26px] font-extrabold text-ink">
        Good Morning, meow
      </h2>
      <p className="mt-1 text-sm font-medium text-ink-muted">
        You have 7 tasks due today and 4 overdue
      </p>
    </div>
  );
}

export default Dashboard;
