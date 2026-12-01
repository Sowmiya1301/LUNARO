import React, { useEffect, useState } from "react";
import { FiSearch, FiBell, FiPlus, FiChevronDown } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

function Header() {
  const [now, setNow] = useState(new Date());
  const { user } = useAuth();
  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const time = now.toLocaleTimeString("en-us", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const date = now.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return (
    <header className="flex h-18 p-2 items-center gap-5 border-b border-line bg-white px-8">
      {/* search */}
      {/* <div className="flex h-11.5 w-110 items-center gap-3 border rounded-xl border-line px-4 ">
        <FiSearch size={20} className="text-ink-muted" />
        <input
          type="text"
          placeholder="Find task or projects"
          className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-ink-faint"
        />
      </div> */}

      {/* Time and date */}
      <div className="ml-auto text-right">
        <p className="text-lg font-bold leading-tight text-ink">{time}</p>
        <p className="text-xs font-medium text-ink-muted">{date}</p>
      </div>
      {/* Notification */}
      <div className="h-9 w-px bg-line" />
      <button className="relative flex h-[46px] w-[46px] items-center justify-center rounded-full border border-line text-ink">
        <FiBell size={20} />
        <span className="absolute right-3 top-2.5 h-2 w-2 rounded-full bg-danger ring-2 ring-white" />
      </button>

      {/* New Task */}
      {/* <button className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:opacity-90">
        <FiPlus size={18} />
        New Task
      </button> */}
      {/* Profile */}
      <div className="flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
          {initials}
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-ink"> {user.name} </p>
          <p className="text-xs text-ink-muted"> {user.email} </p>
        </div>
        <FiChevronDown size={18} className="text-ink-muted" />
      </div>
    </header>
  );
}

export default Header;
