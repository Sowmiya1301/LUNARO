import { useEffect, useRef } from "react";

// value is an array of 6 strings, one per box
function CodeInput({ value, onChange, disabled = false, hasError = false }) {
  const refs = useRef([]);
  const focus = (i) => refs.current[i]?.focus();

  // focus the first box whenever the code is empty (first show, or after a wrong code)
  useEffect(() => {
    if (value.every((d) => !d)) focus(0);
  }, [value]);

  const handleChange = (i, e) => {
    const typed = e.target.value.replace(/\D/g, "");
    const next = [...value];

    if (!typed) {
      next[i] = ""; // the digit was deleted
      onChange(next);
      return;
    }
    // one digit normally; several when the phone autofills the whole code
    typed
      .slice(0, 6 - i)
      .split("")
      .forEach((d, k) => {
        next[i + k] = d;
      });
    onChange(next);
    focus(Math.min(i + typed.length, 5));
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !value[i] && i > 0) focus(i - 1);
    if (e.key === "ArrowLeft" && i > 0) focus(i - 1);
    if (e.key === "ArrowRight" && i < 5) focus(i + 1);
  };

  const handlePaste = (e) => {
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!text) return;
    e.preventDefault();
    onChange(Array.from({ length: 6 }, (_, k) => text[k] ?? ""));
    focus(Math.min(text.length, 5));
  };

  return (
    <div className="flex gap-2.5" onPaste={handlePaste}>
      {value.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={digit}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onFocus={(e) => e.target.select()} // typing replaces what is already in the box
          disabled={disabled}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${i + 1}`}
          className={`h-[66px] min-w-0 flex-1 rounded-xl border bg-[#f8f9fc] text-center text-[26px] font-bold text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 disabled:opacity-60 ${
            hasError ? "border-danger" : "border-line"
          }`}
        />
      ))}
    </div>
  );
}

export default CodeInput;
