import { FiCheck } from "react-icons/fi";
import { priorityStyle } from "../utils/taskStyles";

const PREVIEW = [
  {
    title: "Review pull requests",
    done: true,
    priority: "High",
    indent: "ml-0",
  },
  {
    title: "Client Review & Feedback",
    done: false,
    priority: "High",
    indent: "ml-9",
  },
  {
    title: "Write API documentation",
    done: false,
    priority: "Low",
    indent: "ml-3",
  },
];

function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-white">
      <aside className="relative hidden w-[44%] max-w-[640px] flex-col justify-between overflow-hidden bg-primary p-12 text-white lg:flex">
        <div className="pointer-events-none absolute -right-24 -top-44 h-[520px] w-[520px] rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-white/10" />

        <div className="relative flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary">
            <FiCheck size={24} strokeWidth={3} />
          </div>

          <span className="inline-flex items-center text-2xl font-extrabold tracking-wide">
            LUNARO
          </span>
        </div>

        <div className="relative">
          <h1 className="text-[46px] font-extrabold leading-[1.15]">
            Small steps.
            <br />
            Greater things.
          </h1>
          <p className="mt-4 max-w-[400px] text-base font-medium text-white/85">
            Every little task contributes to a bigger achievement.
          </p>
        </div>

        {/* <div className="relative flex flex-col gap-3">
          {PREVIEW.map((p) => (
            <div
              key={p.title}
              className={`flex w-full max-w-[400px] items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-ink shadow-xl ${p.indent}`}
            >
              <span
                className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 ${
                  p.done
                    ? "border-primary bg-primary text-white"
                    : "border-slate-300"
                }`}
              >
                {p.done && <FiCheck size={13} strokeWidth={3} />}
              </span>
              <span
                className={`flex-1 truncate text-sm font-semibold ${p.done ? "text-ink-faint line-through" : ""}`}
              >
                {p.title}
              </span>
              <span
                className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold ${priorityStyle[p.priority]}`}
              >
                {p.priority}
              </span>
            </div>
          ))}
        </div> */}
      </aside>

      <main className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-[400px]">{children}</div>
      </main>
    </div>
  );
}

export default AuthLayout;
