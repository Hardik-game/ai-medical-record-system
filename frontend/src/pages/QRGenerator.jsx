import { useState } from "react";
import QRCode from "react-qr-code";
import api from "../api/client";

const QRGenerator = () => {
  const [durationMinutes, setDurationMinutes] = useState(15);
  const [qr, setQr] = useState(null);
  const [status, setStatus] = useState("");

  const generate = async () => {
    try {
      const { data } = await api.post("/patient/generate-qr", { durationMinutes });
      setQr(data);
      setStatus("");
    } catch (error) {
      setStatus(error.response?.data?.message || "Could not generate QR");
    }
  };

  return (
    <section className="panel narrow">
      <h2>Temporary doctor access</h2>
      {status && <div className="alert">{status}</div>}
      <label>Access duration<select value={durationMinutes} onChange={(e) => setDurationMinutes(Number(e.target.value))}><option value={15}>15 minutes</option><option value={30}>30 minutes</option><option value={60}>1 hour</option></select></label>
      <button className="primary-button" onClick={generate}>Generate QR</button>
      {qr && (
        <div className="qr-box">
          <QRCode value={JSON.stringify({ token: qr.token, expiresAt: qr.expiresAt })} />
          <p>Expires {new Date(qr.expiresAt).toLocaleTimeString()}</p>
        </div>
      )}
    </section>
  );
};

export default QRGenerator;
