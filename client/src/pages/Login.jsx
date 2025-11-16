import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { AnimatedButton } from "../components/ui/AnimatedButton.jsx";

export const Login = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const res = await login(form.email, form.password);
    if (!res.success) {
      setError(res.message);
      return;
    }
    navigate("/");
  };

  return (
    <div className="section-py min-h-[calc(100vh-80px)] bg-slate-950">
      <div className="container-xl flex justify-center">
        <div className="card-glass w-full max-w-md p-6 md:p-8">
          <h2 className="text-xl font-semibold text-slate-50">Sign in</h2>
          <p className="mt-1 text-sm text-slate-400">
            Access your dashboard to manage services and pickups.
          </p>
          <form onSubmit={onSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Email
              </label>
              <input
                className="input mt-1"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Password
              </label>
              <input
                className="input mt-1"
                name="password"
                type="password"
                value={form.password}
                onChange={onChange}
                required
              />
            </div>
            {error && (
              <div className="text-xs text-red-400">{error}</div>
            )}
            <AnimatedButton type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </AnimatedButton>
          </form>
          <div className="mt-4 text-xs text-slate-300">
            New here?{" "}
            <Link to="/register" className="text-emerald-300 hover:text-emerald-200">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
