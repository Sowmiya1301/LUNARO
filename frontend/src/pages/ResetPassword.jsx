import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiLock } from "react-icons/fi";
import * as authApi from "../services/authService";
import AuthLayout from "../components/AuthLayout";
import AuthField from "../components/AuthFields";

function ResetPassword() {
  const { token } = useParams(); // the part of the link after /reset-password/
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [linkProblem, setLinkProblem] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 8)
      return setError("Password must be at least 8 characters");
    if (password !== confirm) return setError("Passwords do not match");

    setBusy(true);
    setError("");
    try {
      await authApi.resetPassword(token, password);
      navigate("/login", {
        replace: true,
        state: { notice: "Password updated. Log in with your new password." },
      });
    } catch (err) {
      setError(err.message);
      setLinkProblem(true);
      setBusy(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        <div>
          <h2 className="text-[30px] font-extrabold text-ink">
            Set a new password
          </h2>
          <p className="mt-2 text-sm font-medium text-ink-muted">
            Choose a strong password you have not used before.
          </p>
        </div>

        <AuthField
          label="New password"
          icon={FiLock}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a new password"
          autoComplete="new-password"
          hint="At least 8 characters"
          autoFocus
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
            {error}{" "}
            {linkProblem && (
              <Link to="/forgot-password" className="font-semibold underline">
                Request a new link
              </Link>
            )}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="h-[52px] rounded-xl bg-primary text-[15px] font-semibold text-white hover:opacity-90 disabled:opacity-60"
        >
          {busy ? "Saving..." : "Reset password"}
        </button>

        <p className="text-center text-sm font-medium text-ink-muted">
          Back to{" "}
          <Link to="/login" className="font-semibold text-primary">
            Log in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default ResetPassword;
