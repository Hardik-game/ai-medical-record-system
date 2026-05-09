import { useState } from "react";
import api from "../api/client";
import PredictionCard from "../components/PredictionCard";

const commonSymptoms = ["fever", "cough", "chest_pain", "headache", "fatigue", "vomiting", "high_blood_pressure", "diabetes", "nausea", "breathlessness"];

const PredictionResults = () => {
  const [selected, setSelected] = useState([]);
  const [custom, setCustom] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggle = (symptom) => setSelected((items) => items.includes(symptom) ? items.filter((item) => item !== symptom) : [...items, symptom]);

  const submit = async () => {
    const symptoms = [...selected, ...custom.split(",").map((s) => s.trim()).filter(Boolean)];
    if (symptoms.length === 0) {
      setError("Select or type at least one symptom.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/patient/predict", { symptoms });
      setResult({ ...data.prediction, healthScore: data.healthScore });
    } catch (err) {
      setError(err.response?.data?.message || "Prediction failed. Check backend and ML API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-stack">
      <section className="panel">
        <h2>Current symptoms</h2>
        <div className="check-grid">
          {commonSymptoms.map((symptom) => (
            <label key={symptom} className="check-card"><input type="checkbox" checked={selected.includes(symptom)} onChange={() => toggle(symptom)} />{symptom.replaceAll("_", " ")}</label>
          ))}
        </div>
        <label>More symptoms<textarea value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="comma separated symptoms" /></label>
        {error && <div className="alert">{error}</div>}
        <button className="primary-button" onClick={submit} disabled={loading}>{loading ? "Predicting..." : "Run AI prediction"}</button>
      </section>
      <PredictionCard result={result} />
      {result?.similar_cases?.length > 0 && (
        <section className="panel">
          <h2>Similar previous cases</h2>
          {result.similar_cases.map((item, index) => <div className="record-row" key={index}><strong>{item.disease}</strong><span>{Math.round(item.similarity * 100)}% match</span></div>)}
        </section>
      )}
    </div>
  );
};

export default PredictionResults;
