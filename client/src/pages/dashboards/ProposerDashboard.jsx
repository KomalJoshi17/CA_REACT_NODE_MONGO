import { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout.jsx";
import { api } from "../../api/axios.js";
import { AnimatedButton } from "../../components/ui/AnimatedButton.jsx";

const emptyForm = {
  title: "",
  description: "",
  locationCity: "",
  locationAddress: "",
  typesAccepted: "",
  operatingHours: "",
  availableDates: "",
  contactEmail: "",
  contactPhone: "",
  images: ""
};

export const ProposerDashboard = () => {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const fetchMyServices = async () => {
    try {
      const { data } = await api.get("/services/my");
      setServices(data);
    } catch (err) {
      console.error("Failed to fetch my services", err);
    }
  };

  useEffect(() => {
    fetchMyServices();
  }, []);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.patch(`/services/${editingId}`, form);
      } else {
        await api.post("/services", form);
      }
      setForm(emptyForm);
      setEditingId(null);
      fetchMyServices();
    } catch (err) {
      console.error("Save service failed", err);
    }
  };

  const onEdit = (s) => {
    setEditingId(s._id);
    setForm({
      title: s.title,
      description: s.description || "",
      locationCity: s.location?.city || "",
      locationAddress: s.location?.address || "",
      typesAccepted: s.typesAccepted?.join(", ") || "",
      operatingHours: s.operatingHours || "",
      availableDates: s.availableDates?.join(", ") || "",
      contactEmail: s.contactEmail || "",
      contactPhone: s.contactPhone || "",
      images: s.images?.join(", ") || ""
    });
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete this service?")) return;
    await api.delete(`/services/${id}`);
    fetchMyServices();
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
        Proposer
      </div>
      <div>• Manage services</div>
      <div>• Update availability</div>
    </nav>
  );

  return (
    <DashboardLayout title="Proposer Workspace" sidebar={sidebar}>
      <h3 style={{ marginTop: 0 }}>Your collection services</h3>
      <div style={{ display: "grid", gap: "1.25rem" }}>
        <form
          onSubmit={onSubmit}
          className="card"
          style={{ padding: "1rem", display: "grid", gap: "0.75rem" }}
        >
          <div className="grid-2" style={{ gap: "0.75rem" }}>
            <div>
              <label style={{ fontSize: "0.8rem" }}>Title</label>
              <input
                className="input"
                name="title"
                value={form.title}
                onChange={onChange}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: "0.8rem" }}>Operating hours</label>
              <input
                className="input"
                name="operatingHours"
                value={form.operatingHours}
                onChange={onChange}
                placeholder="Mon–Sat, 9am–6pm"
                required
              />
            </div>
          </div>
          <div>
            <label style={{ fontSize: "0.8rem" }}>Description</label>
            <textarea
              className="textarea"
              name="description"
              rows={3}
              value={form.description}
              onChange={onChange}
            />
          </div>
          <div className="grid-2" style={{ gap: "0.75rem" }}>
            <div>
              <label style={{ fontSize: "0.8rem" }}>City</label>
              <input
                className="input"
                name="locationCity"
                value={form.locationCity}
                onChange={onChange}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: "0.8rem" }}>Address</label>
              <input
                className="input"
                name="locationAddress"
                value={form.locationAddress}
                onChange={onChange}
                required
              />
            </div>
          </div>
          <div className="grid-2" style={{ gap: "0.75rem" }}>
            <div>
              <label style={{ fontSize: "0.8rem" }}>
                Types accepted (comma separated)
              </label>
              <input
                className="input"
                name="typesAccepted"
                value={form.typesAccepted}
                onChange={onChange}
                placeholder="Laptops, Phones, Batteries"
              />
            </div>
            <div>
              <label style={{ fontSize: "0.8rem" }}>
                Available dates (YYYY‑MM‑DD, comma separated)
              </label>
              <input
                className="input"
                name="availableDates"
                value={form.availableDates}
                onChange={onChange}
              />
            </div>
          </div>
          <div className="grid-2" style={{ gap: "0.75rem" }}>
            <div>
              <label style={{ fontSize: "0.8rem" }}>Contact email</label>
              <input
                className="input"
                name="contactEmail"
                value={form.contactEmail}
                onChange={onChange}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: "0.8rem" }}>Contact phone</label>
              <input
                className="input"
                name="contactPhone"
                value={form.contactPhone}
                onChange={onChange}
                required
              />
            </div>
          </div>
          <div>
            <label style={{ fontSize: "0.8rem" }}>
              Service images (URLs, comma separated)
            </label>
            <input
              className="input"
              name="images"
              value={form.images}
              onChange={onChange}
            />
          </div>

          <AnimatedButton type="submit">
            {editingId ? "Update service" : "Add service"}
          </AnimatedButton>
        </form>

        <div style={{ overflowX: "auto" }}>
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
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
                  <td>{s.location?.city}</td>
                  <td>{s.typesAccepted?.slice(0, 3).join(", ")}</td>
                  <td>{s.isActive ? "Yes" : "No"}</td>
                  <td>
                    <button
                      onClick={() => onEdit(s)}
                      style={{
                        fontSize: "0.75rem",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "999px",
                        border: "1px solid rgba(148,163,184,0.6)",
                        background: "transparent",
                        color: "var(--text)",
                        cursor: "pointer",
                        marginRight: "0.35rem"
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(s._id)}
                      style={{
                        fontSize: "0.75rem",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "999px",
                        border: "1px solid rgba(248,113,113,0.8)",
                        background: "transparent",
                        color: "#fecaca",
                        cursor: "pointer"
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {services.length === 0 && (
                <tr>
                  <td colSpan={5}>You have not added any services yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};
