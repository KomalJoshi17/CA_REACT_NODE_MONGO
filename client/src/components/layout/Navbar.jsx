import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext.jsx";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About e-waste" },
  { to: "/why-choose-us", label: "Why choose us" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/categories", label: "Categories" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" }
];

export const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const roleDashboardPath =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "proposer"
      ? "/proposer"
      : "/dashboard";

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl"
    >
      <div className="container-xl">
        <nav className="flex items-center justify-between py-3 md:py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-sky-400 shadow-lg shadow-emerald-500/40" />
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-wide text-slate-50 md:text-base">
                E‑Waste Platform
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-emerald-200/70">
                Collect · Recycle · Sustain
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-slate-300/80 md:flex">
            {navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link key={link.to} to={link.to} className="relative">
                  <span className={active ? "text-emerald-300" : "hover:text-slate-50"}>
                    {link.label}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em]">
            {!user && (
              <>
                <Link
                  to="/login"
                  className="hidden rounded-full border border-slate-700/80 px-3 py-1.5 text-slate-200 hover:border-slate-500 hover:text-slate-50 md:inline-flex"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-400/90 via-emerald-500 to-sky-400 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-950 shadow-md shadow-emerald-500/40 hover:brightness-110"
                >
                  Join network
                </Link>
              </>
            )}

            {user && (
              <>
                <Link
                  to={roleDashboardPath}
                  className="hidden rounded-full border border-slate-700/80 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-slate-200 hover:border-emerald-500/70 hover:text-emerald-300 md:inline-flex"
                >
                  {user.role === "admin"
                    ? "Admin"
                    : user.role === "proposer"
                    ? "Partner"
                    : "Dashboard"}
                </Link>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center rounded-full border border-slate-700/80 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-slate-300 hover:border-red-400/80 hover:text-red-200"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </nav>
      </div>
    </motion.header>
  );
};
