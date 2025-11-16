import { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout.jsx";
import { api } from "../../api/axios.js";
import { ServiceCard } from "../../components/ui/ServiceCard.jsx";

export const UserDashboard = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await api.get("/services");
      setServices(data.slice(0, 6));
    };
    fetch();
  }, []);

  const sidebar = (
    <nav>
      <div
        style={{
          fontSize: "0.75rem",
          textTransform: "uppercase",
          marginBottom: "0.5rem",
          color: "var(--muted)"
        }}
      >
        End-user
      </div>
      <div>• Recent services</div>
      <div>• Saved pickups (future feature)</div>
    </nav>
  );

  return (
    <DashboardLayout title="Your recycling snapshot" sidebar={sidebar}>
      <p style={{ fontSize: "0.9rem", color: "var(--muted)" }}>
        This area can be extended to show your bookings, recycling metrics and upcoming
        pickups.
      </p>
      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          marginTop: "1rem"
        }}
      >
        {services.map((s) => (
          <ServiceCard key={s._id} service={s} />
        ))}
        {services.length === 0 && (
          <div className="card" style={{ padding: "1rem" }}>
            No services available yet.
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
