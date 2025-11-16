import { motion } from "framer-motion";

export const ServiceCard = ({ service }) => {
  return (
    <motion.div
      className="card"
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{
        padding: "1rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.4rem"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ fontWeight: 600, fontSize: "1rem" }}>{service.title}</div>
        <div
          style={{
            fontSize: "0.7rem",
            padding: "0.18rem 0.5rem",
            borderRadius: "999px",
            border: "1px solid rgba(148,163,184,0.5)",
            color: "var(--muted)"
          }}
        >
          {service.location?.city}
        </div>
      </div>
      <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
        {service.description || "Certified e-waste collection and recycling service."}
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.35rem",
          marginTop: "0.35rem"
        }}
      >
        {service.typesAccepted?.slice(0, 4).map((t) => (
          <span
            key={t}
            style={{
              fontSize: "0.7rem",
              padding: "0.2rem 0.45rem",
              borderRadius: "999px",
              background: "rgba(15,23,42,0.9)",
              border: "1px solid rgba(148,163,184,0.5)",
              color: "var(--muted)"
            }}
          >
            {t}
          </span>
        ))}
      </div>
      <div
        style={{
          marginTop: "0.45rem",
          fontSize: "0.78rem",
          color: "var(--muted)",
          display: "flex",
          justifyContent: "space-between",
          gap: "0.75rem",
          flexWrap: "wrap"
        }}
      >
        <span>Hours: {service.operatingHours}</span>
        <span>
          Next slot: {service.availableDates?.[0] || "Check calendar in Proposer dashboard"}
        </span>
      </div>
      <div
        style={{
          marginTop: "0.45rem",
          fontSize: "0.78rem",
          color: "var(--muted)"
        }}
      >
        Contact: {service.contactEmail} · {service.contactPhone}
      </div>
    </motion.div>
  );
};
