export const Footer = () => {
  return (
    <footer className="bg-slate-950 pt-6 pb-10">
      <div className="container-xl" style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
        <div
          style={{
            borderTop: "1px solid rgba(148,163,184,0.3)",
            paddingTop: "1rem",
            display: "flex",
            justifyContent: "space-between",
            gap: "0.75rem",
            flexWrap: "wrap"
          }}
        >
          <div>© {new Date().getFullYear()} E‑Waste Platform. All rights reserved.</div>
          <div>Designed for sustainable cities & circular economies.</div>
        </div>
      </div>
    </footer>
  );
};
