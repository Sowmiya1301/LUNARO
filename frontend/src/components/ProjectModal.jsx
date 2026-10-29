import { useEffect, useState } from "react";
import { FiX, FiCheck } from "react-icons/fi";
import { useProjects } from "../context/ProjectsContext";
import { PROJECT_COLORS } from "../utils/projectColors";
import { Field, inputClass } from "./FormParts";

const emptyForm = {
  title: "",
  description: "",
  color: PROJECT_COLORS[0].bg,
  dueDate: "",
};

function ProjectModal({ onClose, project = null }) {
  const isEdit = Boolean(project);
  const { projects, addProject, updateProject } = useProjects();
  const [form, setForm] = useState(
    project
      ? {
          title: project.title,
          description: project.description || "",
          color: project.color,
          dueDate: project.dueDate || "",
        }
      : emptyForm,
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) {
      setError("Project name is required");
      return;
    }
    const taken = projects.some(
      (p) =>
        p.id !== project?.id && p.title.toLowerCase() === title.toLowerCase(),
    );
    if (taken) {
      setError("A project with this name already exists");
      return;
    }
    setSaving(true);
    try {
      const data = { ...form, title };
      if (isEdit) await updateProject(project.id, data);
      else await addProject(data);
      onClose();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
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
        className="flex max-h-full w-full max-w-[520px] flex-col gap-5 overflow-y-auto rounded-3xl bg-white p-7 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-[22px] font-extrabold text-ink">
              {isEdit ? "Edit Project" : "New Project"}
            </h2>
            <p className="mt-1 text-[13px] font-medium text-ink-muted">
              Group related tasks under one project.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line"
          >
            <FiX size={18} />
          </button>
        </div>

        <Field label="Project Name" required>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            autoFocus
            placeholder="e.g. Portfolio Website"
            className={inputClass}
          />
          {error && (
            <span className="text-xs font-medium text-danger">{error}</span>
          )}
        </Field>

        <Field label="Description">
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            placeholder="What is this project about? (optional)"
            className={`${inputClass} resize-none`}
          />
        </Field>

        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-semibold text-ink">Color</span>
          <div className="flex gap-2.5">
            {PROJECT_COLORS.map((c) => (
              <button
                type="button"
                key={c.name}
                aria-label={c.name}
                aria-pressed={form.color === c.bg}
                onClick={() => setForm({ ...form, color: c.bg })}
                className={`flex h-11 w-11 items-center justify-center rounded-full border-2 ${
                  form.color === c.bg
                    ? "border-slate-300"
                    : "border-transparent"
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-white ${c.bg}`}
                >
                  {form.color === c.bg && <FiCheck size={16} strokeWidth={3} />}
                </span>
              </button>
            ))}
          </div>
        </div>

        <Field label="Due Date">
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            className={inputClass}
          />
        </Field>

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
            disabled={saving}
            className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            {saving ? "Saving..." : isEdit ? "Save Changes" : "Create Project"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProjectModal;
