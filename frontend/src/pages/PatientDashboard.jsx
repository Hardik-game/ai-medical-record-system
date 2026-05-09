import { useEffect, useState } from "react";
import api from "../api/client";
import EmptyState from "../components/EmptyState";
import { DiseaseFrequencyChart, HealthTrendChart } from "../components/TrendChart";

const PatientDashboard = () => {
  const [records, setRecords] = useState([]);
  const [trend, setTrend] = useState({ trend: [], diseaseFrequency: {} });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/patient/history"), api.get("/patient/recovery-trend")])
      .then(([historyResponse, trendResponse]) => {
        setRecords(historyResponse.data.records);
        setTrend(trendResponse.data);
      })
      .catch(() => setError("Could not load dashboard data. Check backend and MongoDB settings."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <section className="panel"><div className="inline-loader">Loading dashboard...</div></section>;

  return (
    <div className="page-stack">
      {error && <div className="alert">{error}</div>}
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Patient workspace</p>
          <h2>Medical history, predictions, and doctor access in one place</h2>
        </div>
        <a className="primary-button link-button" href="/patient/predict">Start prediction</a>
      </section>
      <div className="stats-grid">
        <section className="metric"><span>Total reports</span><strong>{records.length}</strong></section>
        <section className="metric"><span>Last health score</span><strong>{trend.trend.at(-1)?.healthScore || "-"}</strong></section>
        <section className="metric"><span>Tracked diseases</span><strong>{Object.keys(trend.diseaseFrequency).length}</strong></section>
      </div>
      <section className="panel"><h2>Recovery progress</h2><HealthTrendChart data={trend.trend} /></section>
      <section className="panel"><h2>Disease frequency</h2><DiseaseFrequencyChart data={trend.diseaseFrequency} /></section>
      <section className="panel">
        <h2>Recent records</h2>
        <div className="record-list">
          {records.length === 0 ? (
            <EmptyState title="No records uploaded" text="Upload a lab report or run a symptom prediction to begin building your history." />
          ) : records.map((record) => (
            <article className="record-row" key={record._id}>
              <div><strong>{record.diagnosis || record.prediction?.predicted_disease || "Medical report"}</strong><span>{new Date(record.createdAt).toLocaleString()}</span></div>
              {record.fileUrl && <a href={(import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace("/api", record.fileUrl)} target="_blank">Open file</a>}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PatientDashboard;
