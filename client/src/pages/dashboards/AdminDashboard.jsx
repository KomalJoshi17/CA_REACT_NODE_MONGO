import { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout.jsx";
import { api } from "../../api/axios.js";

export const AdminDashboard = () => {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [services, setServices] = useState([]);

  const fetchData = async () => {
    try {
      const [u, s] = await Promise.all([
        api.get("/admin/users/pending"),
        api.get("/admin/services")
      ]);
      setPendingUsers(u.data);
      setServices(s.data);
    } catch (err) {
      console.error("Admin fetch failed", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const verifyUser = async (id) => {
    await api.patch(`/admin/users/${id}/verify`);
    fetchData();
  };

  const approveProposer = async (id) => {
    await api.patch(`/admin/proposers/${id}/approve`);
    fetchData();
  };

  const toggleService = async (id) => {
    await api.patch(`/admin/services/${id}/toggle`);
    fetchData();
  };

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
        Overview
      </div>
      <div>• Pending verifications</div>
      <div>• All services</div>
    </nav>
  );

  return (
    <DashboardLayout title="Admin Console" sidebar={sidebar}>
      <h3 style={{ marginTop: 0, marginBottom: "0.5rem" }}>Pending accounts</h3>
      <div style={{ overflowX: "auto" }}>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Unique ID</th>
              <th>Verified</th>
              <th>Approved</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pendingUsers.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.uniqueId}</td>
                <td>{u.isVerified ? "Yes" : "No"}</td>
                <td>{u.role === "proposer" ? (u.isApproved ? "Yes" : "No") : "-"}</td>
                <td>
                  {!u.isVerified && (
                    <button
                      onClick={() => verifyUser(u._id)}
                      style={{
                        fontSize: "0.75rem",
                        padding: "0.25rem 0.6rem",
                        borderRadius: "999px",
                        border: "1px solid rgba(148,163,184,0.6)",
                        background: "transparent",
                        color: "var(--text)",
                        cursor: "pointer",
                        marginRight: "0.35rem"
                      }}
                    >
                      Verify
                    </button>
                  )}
                  {u.role === "proposer" && !u.isApproved && (
                    <button
                      onClick={() => approveProposer(u._id)}
                      style={{
                        fontSize: "0.75rem",
                        padding: "0.25rem 0.6rem",
                        borderRadius: "999px",
                        border: "1px solid rgba(74,222,128,0.7)",
                        background: "transparent",
                        color: "var(--text)",
                        cursor: "pointer"
                      }}
                    >
                      Approve
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {pendingUsers.length === 0 && (
              <tr>
                <td colSpan={7}>No pending accounts.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem" }}>All listings</h3>
      <div style={{ overflowX: "auto" }}>
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Proposer</th>
              <th>City</th>
              <th>Types</th>
              <th>Active</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s._id}>
                <td>{s.title}</td>
                <td>{s.proposer?.name}</td>
                <td>{s.location?.city}</td>
                <td>{s.typesAccepted?.slice(0, 3).join(", ")}</td>
                <td>{s.isActive ? "Yes" : "No"}</td>
                <td>
                  <button
                    onClick={() => toggleService(s._id)}
                    style={{
                      fontSize: "0.75rem",
                      padding: "0.25rem 0.6rem",
                      borderRadius: "999px",
                      border: "1px solid rgba(148,163,184,0.6)",
                      background: "transparent",
                      color: "var(--text)",
                      cursor: "pointer"
                    }}
                  >
                    {s.isActive ? "Disable" : "Enable"}
                  </button>
                </td>
              </tr>
            ))}
            {services.length === 0 && (
              <tr>
                <td colSpan={6}>No services yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};
