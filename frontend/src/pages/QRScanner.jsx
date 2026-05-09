import { useState } from "react";
import { Scanner } from "@yudiel/react-qr-scanner";
import api from "../api/client";

const QRScanner = () => {
  const [patientId, setPatientId] = useState("");
  const [message, setMessage] = useState("");

  const handleScan = async (result) => {
    const raw = result?.[0]?.rawValue;
    if (!raw || patientId) return;
    const { data } = await api.post("/doctor/scan-qr", { payload: raw });
    setPatientId(data.patientId);
    setMessage(`Access granted until ${new Date(data.expiresAt).toLocaleTimeString()}`);
  };

  return (
    <section className="panel narrow">
      <h2>Scan patient QR</h2>
      <div className="scanner"><Scanner onScan={handleScan} onError={(error) => setMessage(error.message)} /></div>
      {message && <div className="success">{message}</div>}
      {patientId && <a className="primary-button link-button" href={`/doctor?patient=${patientId}`}>Open patient dashboard</a>}
    </section>
  );
};

export default QRScanner;
