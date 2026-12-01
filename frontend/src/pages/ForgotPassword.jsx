import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiChevronLeft } from "react-icons/fi";
import * as authApi from "../services/authService";
import AuthLayout from "../components/AuthLayout";
import AuthField from "../components/AuthFields";
import CodeInput from "../components/CodeInput";

const emptyCode = () => Array(6).fill("");

const formatWait = (s) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState("email"); // 'email' or 'reset'
  const [email, setEmail] = useState("");
  const [code, setCode] = useState(emptyCode());
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [resendIn, setResendIn] = useState(0);

  // counts down the "Resend code" wait, one second at a time
  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const sendCode = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await authApi.forgotPassword(email.trim());
      setCode(emptyCode());
      setResendIn(60);
      setStep("reset");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email");
      return;
    }
    sendCode();
  };

  const handleReset = async (e) => {
    e.preventDefault();
    const joined = code.join("");
    if (joined.length < 6) return setError("Enter all 6 digits of the code");
    if (password.length < 8)
      return setError("Password must be at least 8 characters");
    if (password !== confirm) return setError("Passwords do not match");

    setBusy(true);
    setError("");
    try {
      await authApi.resetPassword(email.trim(), joined, password);
      navigate("/login", {
        replace: true,
        state: { notice: "Password updated. Log in with your new password." },
      });
    } catch (err) {
      setError(err.message);
      setCode(emptyCode());
      setBusy(false);
    }
  };

  const goBack = () => {
    setStep("email");
    setCode(emptyCode());
    setPassword("");
    setConfirm("");
    setError("");
  };

  if (step === "reset") {
    return (
      <AuthLayout>
        <form onSubmit={handleReset} noValidate className="flex flex-col gap-5">
          <button
            type="button"
            onClick={goBack}
            className="flex w-fit items-center gap-1.5 text-[13px] font-semibold text-ink-muted"
          >
            <FiChevronLeft size={16} />
            Use a different email
          </button>

          <div>
            <h2 className="text-[30px] font-extrabold text-ink">
              Check your email
            </h2>
            <p className="mt-2 text-sm font-medium text-ink-muted">
              If an account exists for{" "}
              <span className="font-semibold text-ink">{email.trim()}</span>, we
              sent a 6-digit code. It expires in 10 minutes.
            </p>
          </div>

          <CodeInput
            value={code}
            onChange={setCode}
            disabled={busy}
            hasError={Boolean(error)}
          />

          <AuthField
            label="New password"
            icon={FiLock}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a new password"
            autoComplete="new-password"
            hint="At least 8 characters"
          />
          <AuthField
            label="Confirm new password"
            icon={FiLock}
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Repeat your new password"
            autoComplete="new-password"
          />

          {error && (
            <p role="alert" className="text-sm font-medium text-danger">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="h-[52px] rounded-xl bg-primary text-[15px] font-semibold text-white hover:opacity-90 disabled:opacity-60"
          >
            {busy ? "Saving..." : "Reset password"}
          </button>

          <p className="flex justify-center gap-1.5 text-sm font-medium text-ink-muted">
            Didn&apos;t get it?
            <button
              type="button"
              onClick={sendCode}
              disabled={resendIn > 0 || busy}
              className="font-semibold text-primary disabled:text-ink-faint"
            >
              {resendIn > 0
                ? `Resend code in ${formatWait(resendIn)}`
                : "Resend code"}
            </button>
          </p>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <form
        onSubmit={handleEmailSubmit}
        noValidate
        className="flex flex-col gap-6"
      >
        <Link
          to="/login"
          className="flex w-fit items-center gap-1.5 text-[13px] font-semibold text-ink-muted"
        >
          <FiChevronLeft size={16} />
          Back to login
        </Link>

        <div>
          <h2 className="text-[30px] font-extrabold text-ink">
            Forgot your password?
          </h2>
          <p className="mt-2 text-sm font-medium text-ink-muted">
            Enter the email you registered with and we&apos;ll send you a code
            to reset it.
          </p>
        </div>

        <AuthField
          label="Email"
          icon={FiMail}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          autoFocus
        />

        {error && (
          <p role="alert" className="text-sm font-medium text-danger">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="h-[52px] rounded-xl bg-primary text-[15px] font-semibold text-white hover:opacity-90 disabled:opacity-60"
        >
          {busy ? "Sending..." : "Send code"}
        </button>

        <p className="text-center text-sm font-medium text-ink-muted">
          Remembered it?{" "}
          <Link to="/login" className="font-semibold text-primary">
            Log in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default ForgotPassword;
