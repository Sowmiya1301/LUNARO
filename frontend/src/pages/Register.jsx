import { useState } from "react";
import { Link } from "react-router-dom";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import * as authApi from "../services/authService";
import AuthLayout from "../components/AuthLayout";
import AuthField from "../components/AuthFields";

function Register() {
  const { setUser } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setError("Please enter your name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      return setError("Please enter a valid email");
    if (form.password.length < 8)
      return setError("Password must be at least 8 characters");
    if (form.password !== form.confirm)
      return setError("Passwords do not match");

    setBusy(true);
    setError("");
    try {
      const user = await authApi.register(
        form.name.trim(),
        form.email.trim(),
        form.password,
      );
      setUser(user);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div>
          <h2 className="text-[30px] font-extrabold text-ink">
            Create your account
          </h2>
          <p className="mt-2 text-sm font-medium text-ink-muted">
            Start organizing your work with LUNARO.
          </p>
        </div>

        <AuthField
          label="Full name"
          icon={FiUser}
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          autoComplete="name"
          autoFocus
        />
        <AuthField
          label="Email"
          icon={FiMail}
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          autoComplete="email"
        />
        <AuthField
          label="Password"
          icon={FiLock}
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Create a password"
          autoComplete="new-password"
          hint="At least 8 characters"
        />
        <AuthField
          label="Confirm password"
          icon={FiLock}
          type="password"
          name="confirm"
          value={form.confirm}
          onChange={handleChange}
          placeholder="Repeat your password"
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
          {busy ? "Creating account..." : "Create account"}
        </button>

        <p className="text-center text-sm font-medium text-ink-muted">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary">
            Log in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default Register;
