import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { AnimatedButton } from "../components/ui/AnimatedButton.jsx";

export const Register = () => {
  const { register, loading } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    uniqueId: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    const res = await register(form);
    if (!res.success) {
      setError(res.message);
    } else {
      setMessage(res.message);
    }
  };

  return (
    <div className="section-py min-h-[calc(100vh-80px)] bg-slate-950">
      <div className="container-xl flex justify-center">
        <div className="card-glass w-full max-w-2xl p-6 md:p-8">
          <h2 className="text-xl font-semibold text-slate-50">Create an account</h2>
          <p className="mt-1 text-sm text-slate-400">
            Choose whether you&apos;re a household / business user or a collection/recycling
            partner.
          </p>
          <form onSubmit={onSubmit} className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Full name
              </label>
              <input
                className="input mt-1"
                name="name"
                value={form.name}
                onChange={onChange}
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Email
              </label>
              <input
                className="input mt-1"
                type="email"
                name="email"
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
                type="password"
                name="password"
                value={form.password}
                onChange={onChange}
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Role
              </label>
              <select
                className="select mt-1"
                name="role"
                value={form.role}
                onChange={onChange}
              >
                <option value="user">End-user (household / business)</option>
                <option value="proposer">Collection agency / recycling center</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Unique identifier (license / registration)
              </label>
              <input
                className="input mt-1"
                name="uniqueId"
                value={form.uniqueId}
                onChange={onChange}
                required
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              {error && <div className="text-xs text-red-400">{error}</div>}
              {message && (
                <div className="text-xs text-emerald-300">{message}</div>
              )}
              <AnimatedButton type="submit" disabled={loading}>
                {loading ? "Creating account..." : "Register"}
              </AnimatedButton>
              <div className="pt-1 text-xs text-slate-300">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-emerald-300 hover:text-emerald-200"
                >
                  Sign in
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
