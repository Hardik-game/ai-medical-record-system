import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/client";

const DoctorDashboard = () => {
  const [params] = useSearchParams();
  const [data, setData] = useState(null);
  const [form, setForm] = useState({ notes: "", recommendations: "", medicine: "" });

  useEffect(() => {
    const patient = params.get("patient");
    if (patient) api.get(`/doctor/patient/${patient}`).then(({ data }) => setData(data));
  }, [params]);

  const savePrescription = async () => {
    await api.post("/doctor/add-prescription", {
      patientId: data.patient._id,
      notes: form.notes,
      recommendations: form.recommendations,
      medicines: form.medicine ? [{ name: form.medicine }] : [],
    });
    setForm({ notes: "", recommendations: "", medicine: "" });
    const refreshed = await api.get(`/doctor/patient/${data.patient._id}`);
    setData(refreshed.data);
  };

  if (!data) return <section className="panel"><h2>Doctor dashboard</h2><p>Scan a patient QR code to view temporary medical access.</p></section>;

  return (
    <div className="page-stack">
      <section className="panel"><h2>{data.patient.name}</h2><p>{data.patient.email} · Age {data.patient.age || "-"} · {data.patient.gender || "-"}</p></section>
      <section className="panel">
        <h2>Medical history</h2>
        {data.records.map((record) => <div className="record-row" key={record._id}><strong>{record.diagnosis || "Report"}</strong><span>{new Date(record.createdAt).toLocaleString()}</span></div>)}
      </section>
      <section className="panel">
        <h2>Add prescription</h2>
        <div className="grid two">
          <label>Medicine<input value={form.medicine} onChange={(e) => setForm({ ...form, medicine: e.target.value })} /></label>
          <label>Recommendations<input value={form.recommendations} onChange={(e) => setForm({ ...form, recommendations: e.target.value })} /></label>
        </div>
        <label>Notes<textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label>
        <button className="primary-button" onClick={savePrescription}>Save prescription</button>
      </section>
    </div>
  );
};

export default DoctorDashboard;
