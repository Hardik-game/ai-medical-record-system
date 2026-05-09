import { useEffect, useState } from "react";
import api from "../api/client";
import EmptyState from "../components/EmptyState";

const Appointments = () => {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ doctorId: "", scheduledAt: "", reason: "" });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/auth/doctors")
      .then(({ data }) => setDoctors(data.doctors))
      .catch(() => setStatus("Could not load doctors. Make sure the backend is running."))
      .finally(() => setLoading(false));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setStatus("");
    try {
      await api.post("/patient/appointments", form);
      setStatus("Appointment request sent");
      setForm({ doctorId: "", scheduledAt: "", reason: "" });
    } catch (error) {
      setStatus(error.response?.data?.message || "Could not book appointment");
    }
  };

  return (
    <section className="panel narrow">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Care coordination</p>
          <h2>Book appointment</h2>
        </div>
      </div>
      {status && <div className={status.includes("sent") ? "success" : "alert"}>{status}</div>}
      {loading ? (
        <div className="inline-loader">Loading doctors...</div>
      ) : doctors.length === 0 ? (
        <EmptyState title="No doctors yet" text="Register a doctor account first, then come back to request an appointment." />
      ) : (
        <form className="form-stack" onSubmit={submit}>
          <label>
            Doctor
            <select value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: e.target.value })} required>
              <option value="">Select doctor</option>
              {doctors.map((doctor) => (
                <option key={doctor._id} value={doctor._id}>
                  {doctor.name}{doctor.specialization ? ` - ${doctor.specialization}` : ""}
                </option>
              ))}
            </select>
          </label>
          <label>
            Date and time
            <input type="datetime-local" value={form.scheduledAt} onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })} required />
          </label>
          <label>
            Reason
            <textarea value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} placeholder="Brief reason for visit" />
          </label>
          <button className="primary-button">Request appointment</button>
        </form>
      )}
    </section>
  );
};

export default Appointments;
