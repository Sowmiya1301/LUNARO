import { useEffect, useState } from "react";
import { FiChevronDown, FiX } from "react-icons/fi";
import { useTasks } from "../context/TasksContext";
import { projects } from "../data/projects";

const emptyForm = {
  title: "",
  description: "",
  project: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
};

const fromTask = (t) => ({
  title: t.title,
  description: t.description || "",
  project: t.project === "No project" ? "" : t.project,
  priority: t.priority,
  status: t.status,
  dueDate: t.dueDate,
});

const inputClass =
  "w-full rounded-xl border border-line bg-[#f8f9fc] px-3.5 py-3 text-sm font-medium text-ink outline-none placeholder:text-ink-faint focus:border-primary focus:ring-1 focus:ring-primary";

// component composition
function Field({ label, required, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[13px] font-semibold text-ink">
        {label} {required && <span className="text-danger">*</span>}
      </span>
      {children}
    </label>
  );
}

function Select({ options, placeholder, ...props }) {
  return (
    <div className="relative">
      <select {...props} className={`${inputClass} appearance-none pr-10`}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <FiChevronDown
        size={18}
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
      />
    </div>
  );
}

function TaskModel({ onClose, defaultDate = "", task = null }) {
  const isEdit = Boolean(task);
  const [form, setForm] = useState(
    task ? fromTask(task) : { ...emptyForm, dueDate: defaultDate },
  );
  const [error, setError] = useState("");
  const { addTask, updateTask } = useTasks();

  //   close if click esc key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Task title is required");
      return;
    }
    if (isEdit)
      updateTask(task.id, { ...form, project: form.project || "No project" });
    else addTask(form);
    onClose();
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4"
      onClick={onClose}
    >
      <form
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="flex max-h-full w-full max-w-135 flex-col gap-5 overflow-y-auto rounded-3xl bg-white p-7 shadow-2xl"
      >
        {/* header */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-[22px] font-extrabold text-ink">
              {isEdit ? "Edit Task" : "Create New Task"}
            </h2>
            <p className="mt-1 text-[13px] font-medium text-ink-muted">
              {isEdit
                ? "Update the details below."
                : "Fill in the details below to add a task."}
            </p>
          </div>
          {/* <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-line">
            <FiX size={18} />
          </button> */}
        </div>

        <Field label="Task Title" required>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="What needs to be done?"
            autoFocus
            className={inputClass}
          />
          {error && (
            <span className="text-xs font-medium text-danger"> {error} </span>
          )}
        </Field>

        <Field label="Description">
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Add more details (Optional)"
            rows={3}
            className={`${inputClass} resize-none`}
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Project">
            <Select
              name="project"
              value={form.project}
              onChange={handleChange}
              placeholder="Select Project"
              options={projects.map((p) => p.title)}
            />
          </Field>
          <Field label="Due Date">
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>
          <Field label="Priority">
            <Select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              options={["Low", "Medium", "High"]}
            />
          </Field>
          <Field label="Status">
            <Select
              name="status"
              value={form.status}
              onChange={handleChange}
              options={["Pending", "In Progress", "Completed"]}
            />
          </Field>
        </div>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#eef0f4] px-6 py-3 text-sm font-semibold text-slate-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            {isEdit ? "Save Changes" : "Save Task"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default TaskModel;
