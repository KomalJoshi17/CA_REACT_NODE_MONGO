import { motion } from "framer-motion";

export const DashboardLayout = ({ title, sidebar, children }) => {
  return (
    <section className="section-py">
      <div className="container-xl dashboard-grid">
        <motion.aside
          className="card sidebar"
          initial={{ x: -18, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <h3 style={{ marginTop: 0, fontSize: "1rem" }}>{title}</h3>
          {sidebar}
        </motion.aside>
        <motion.main
          className="card"
          initial={{ x: 18, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          style={{ padding: "1.25rem" }}
        >
          {children}
        </motion.main>
      </div>
    </section>
  );
};
