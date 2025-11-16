import { motion } from "framer-motion";
import { AnimatedButton } from "./AnimatedButton.jsx";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  return (
    <section className="section-py hero-gradient">
      <div className="container-xl grid gap-10 lg:grid-cols-2 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
        >
          <div
            style={{
              padding: "0.25rem 0.7rem",
              borderRadius: "999px",
              border: "1px solid rgba(148,163,184,0.45)",
              width: "fit-content",
              fontSize: "0.75rem",
              color: "var(--muted)",
              display: "flex",
              alignItems: "center",
              gap: "0.35rem"
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, #4ade80 0, #22c55e 50%, #166534 100%)",
                boxShadow: "0 0 18px rgba(34,197,94,0.9)"
              }}
            />
            Smart E‑waste logistics for cities & communities
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            style={{
              fontSize: "clamp(2.1rem, 3vw + 1.6rem, 3rem)",
              lineHeight: 1.13,
              fontWeight: 700
            }}
          >
            Connect <span style={{ color: "var(--primary)" }}>households</span>,
            <span style={{ color: "var(--accent)" }}> businesses</span> & certified
            recyclers in one platform.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            style={{
              color: "var(--muted)",
              maxWidth: 520,
              fontSize: "0.97rem"
            }}
          >
            Schedule safe e‑waste pickups, discover nearby collection partners, and
            track the impact of your recycling efforts in real-time dashboards.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ display: "flex", gap: "0.9rem", flexWrap: "wrap" }}
          >
            <Link to="/register">
              <AnimatedButton>Join the network</AnimatedButton>
            </Link>
            <Link to="/login">
              <button
                style={{
                  borderRadius: "999px",
                  padding: "0.7rem 1.3rem",
                  border: "1px solid rgba(148,163,184,0.5)",
                  background: "transparent",
                  color: "var(--muted)",
                  fontSize: "0.9rem",
                  cursor: "pointer"
                }}
              >
                Sign in
              </button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div
            className="card"
            style={{
              padding: "1rem",
              position: "relative",
              overflow: "hidden",
              minHeight: 260
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "-40%",
                background:
                  "radial-gradient(circle at 0% 0%, rgba(56,189,248,0.12), transparent 60%), radial-gradient(circle at 100% 100%, rgba(74,222,128,0.18), transparent 55%)",
                opacity: 0.9
              }}
            />
            <motion.div
              style={{
                position: "relative",
                display: "grid",
                gap: "1rem"
              }}
            >
              <motion.div
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="card"
                style={{ padding: "0.85rem 1rem", borderRadius: "1rem" }}
              >
                <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
                  Today&apos;s pickup slots
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    marginTop: "0.3rem"
                  }}
                >
                  <div style={{ fontSize: "1.4rem", fontWeight: 600 }}>184</div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#4ade80",
                      display: "flex",
                      gap: "0.25rem",
                      alignItems: "center"
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#4ade80"
                      }}
                    />
                    +23% vs last week
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="card"
                style={{ padding: "0.85rem 1rem", borderRadius: "1rem" }}
              >
                <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
                  Recycled this month
                </div>
                <div style={{ fontSize: "1.4rem", fontWeight: 600 }}>12.4 tons</div>
                <div
                  style={{
                    marginTop: "0.3rem",
                    height: 6,
                    borderRadius: 999,
                    background: "rgba(15,23,42,0.9)",
                    overflow: "hidden"
                  }}
                >
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "68%" }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    style={{
                      height: "100%",
                      borderRadius: "999px",
                      background:
                        "linear-gradient(90deg, #22c55e, #4ade80, #38bdf8)"
                    }}
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
