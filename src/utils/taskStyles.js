export const priorityStyle = {
  High: "bg-red-100 text-red-600",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-green-100 text-green-700",
};

export const statusStyle = {
  Pending: { pill: "bg-amber-100 text-amber-700", dot: "bg-amber-500" },
  "In Progress": {
    pill: "bg-violet-100 text-violet-700",
    dot: "bg-violet-500",
  },
  Completed: { pill: "bg-green-100 text-green-700", dot: "bg-green-500" },
};

export const ROW_GRID =
  "grid grid-cols-[24px_1fr_110px_140px_150px_84px] items-center gap-4 px-6";
