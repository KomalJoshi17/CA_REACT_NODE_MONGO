import { motion } from "framer-motion";

export const AnimatedButton = ({ children, ...props }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.03, boxShadow: "0 0 35px rgba(34,197,94,0.45)" }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      style={{
        borderRadius: "999px",
        border: "1px solid rgba(74,222,128,0.7)",
        background:
          "radial-gradient(circle at 30% 0%, rgba(74,222,128,0.35), rgba(15,23,42,1))",
        color: "var(--text)",
        padding: "0.7rem 1.6rem",
        fontSize: "0.9rem",
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        cursor: "pointer"
      }}
      {...props}
    >
      {children}
    </motion.button>
  );
};
