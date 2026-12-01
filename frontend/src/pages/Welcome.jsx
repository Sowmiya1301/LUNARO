import { useState } from "react";
import { Navigate } from "react-router-dom";
import { FiUser } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import * as authApi from "../services/authService";
import AuthLayout from "../components/AuthLayout";

function Welcome() {
  const { user, setUser, checking } = useAuth();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // the hooks above always run first; these are only about where this page may be seen
  if (checking) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (user.name) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError("Please enter at least 2 characters");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const updated = await authApi.updateProfile(trimmed);
      setUser(updated); // now the user has a name, so this page redirects to the app
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        <div>
          <h2 className="text-[30px] font-extrabold text-ink">
            Welcome to LUNARO
          </h2>
          <p className="mt-2 text-sm font-medium text-ink-muted">
            Just one more thing. What should we call you?
          </p>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-[13px] font-semibold text-ink">Full name</span>
          <span className="flex h-[50px] items-center gap-2.5 rounded-xl border border-line bg-[#f8f9fc] px-3.5 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
            <FiUser size={18} className="text-ink-faint" />
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              autoComplete="name"
              autoFocus
              className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-ink-faint"
            />
          </span>
        </label>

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
          {busy ? "Saving..." : "Get started"}
        </button>
      </form>
    </AuthLayout>
  );
}

export default Welcome;
