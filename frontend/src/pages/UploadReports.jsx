import { useState } from "react";
import api from "../api/client";

const UploadReports = () => {
  const [file, setFile] = useState(null);
  const [diagnosis, setDiagnosis] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [message, setMessage] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      const formData = new FormData();
      formData.append("report", file);
      formData.append("diagnosis", diagnosis);
      formData.append("symptoms", JSON.stringify(symptoms.split(",").map((s) => s.trim()).filter(Boolean)));
      await api.post("/patient/upload", formData);
      setMessage("Report uploaded successfully");
      setFile(null);
      setDiagnosis("");
      setSymptoms("");
    } catch (error) {
      setMessage(error.response?.data?.message || "Upload failed");
    }
  };

  return (
    <section className="panel narrow">
      <h2>Upload medical record</h2>
      {message && <div className={message.includes("success") ? "success" : "alert"}>{message}</div>}
      <form className="form-stack" onSubmit={submit}>
        <label>Report file<input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => setFile(e.target.files[0])} required /></label>
        <label>Diagnosis<input value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} placeholder="Optional diagnosis" /></label>
        <label>Symptoms<textarea value={symptoms} onChange={(e) => setSymptoms(e.target.value)} placeholder="fever, cough, fatigue" /></label>
        <button className="primary-button">Upload</button>
      </form>
    </section>
  );
};

export default UploadReports;
