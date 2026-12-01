import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

// a labelled input with an icon; password fields get a show/hide button
function AuthField({ label, icon: Icon, type = "text", hint, ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <label className="flex flex-col gap-2">
      <span className="text-[13px] font-semibold text-ink">{label}</span>
      <span className="flex h-[50px] items-center gap-2.5 rounded-xl border border-line bg-[#f8f9fc] px-3.5 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
        <Icon size={18} className="text-ink-faint" />
        <input
          {...props}
          type={isPassword && show ? "text" : type}
          className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-ink-faint"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            className="text-ink-faint hover:text-ink"
          >
            {show ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        )}
      </span>
      {hint && (
        <span className="text-xs font-medium text-ink-muted">{hint}</span>
      )}
    </label>
  );
}

export default AuthField;
