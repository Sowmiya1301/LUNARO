import { FiChevronDown } from "react-icons/fi";

export const inputClass =
  "w-full rounded-xl border border-line bg-[#f8f9fc] px-3.5 py-3 text-sm font-medium text-ink outline-none placeholder:text-ink-faint focus:border-primary focus:ring-1 focus:ring-primary";
export function Field({ label, required, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[13px] font-semibold text-ink">
        {label} {required && <span className="text-danger">*</span>}
      </span>
      {children}
    </label>
  );
}

export function FilterSelect({ value, onChange, children }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 appearance-none rounded-xl border border-line bg-white pl-4 pr-10 text-sm font-medium text-ink-muted outline-none focus:border-primary"
      >
        {children}
      </select>
      <FiChevronDown
        size={16}
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
      />
    </div>
  );
}
