import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiMail, FiLock } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import * as authApi from "../services/authService";
import AuthLayout from "../components/AuthLayout";
import AuthField from "../components/AuthFields";

function Login() {
  const { setUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // read the message once (e.g. "Password updated") into this page's own state
  const [notice, setNotice] = useState(location.state?.notice ?? "");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // remove it from the browser history entry, so a refresh does not bring it back
  useEffect(() => {
    if (location.state?.notice) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  // hide it by itself after 5 seconds
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 5000);
    return () => clearTimeout(timer);
  }, [notice]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotice("");
    if (!email.trim() || !password) {
      setError("Please enter your email and password");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const user = await authApi.login(email.trim(), password);
      setUser(user); // PublicOnly sees the user and sends them to the app
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        <div>
          <h2 className="text-[30px] font-extrabold text-ink">Welcome back</h2>
          <p className="mt-2 text-sm font-medium text-ink-muted">
            Log in to continue to your tasks.
          </p>
        </div>

        {notice && (
          <p
            role="status"
            className="rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-700"
          >
            {notice}
          </p>
        )}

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

        <div className="flex flex-col gap-2">
          <AuthField
            label="Password"
            icon={FiLock}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
          />
          <Link
            to="/forgot-password"
            className="self-end text-[13px] font-semibold text-primary"
          >
            Forgot password?
          </Link>
        </div>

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
          {busy ? "Logging in..." : "Log in"}
        </button>

        <p className="text-center text-sm font-medium text-ink-muted">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="font-semibold text-primary">
            Register
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default Login;
