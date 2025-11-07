// admin.js — Josh (GitHub JSON API Version)
import React, { useState, useEffect } from "react";
import "./style.css";

export default function AdminDashboard() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", condition: "" });
  const [message, setMessage] = useState("");
  const [encrypted, setEncrypted] = useState("");

  // 🌐 GitHub JSON Server endpoint
  const apiBase = "https://raw.githubusercontent.com/dismercy/Mercy-Healthcare-System/refs/heads/main/patients.json";

  // Load data from GitHub JSON API
  useEffect(() => {
    fetch(apiBase)
      .then((res) => res.json())
      .then((data) => setPatients(data))
      .catch((err) => {
        console.error("Error fetching data:", err);
        setMessage("⚠️ Failed to load patients from GitHub.");
      });
  }, []);

  // Simulate adding new patient (local only)
  const handleAdd = () => {
    const newPatient = {
      id: patients.length + 1,
      ...form,
    };
    setPatients([...patients, newPatient]);
    setMessage("✅ Patient added locally (not persisted to GitHub).");
  };

  // Simulate update (local only)
  const handleUpdate = (id) => {
    setPatients(
      patients.map((p) => (p.id === id ? { ...p, ...form } : p))
    );
    setMessage("✏️ Patient updated locally.");
  };

  // Simulate delete (local only)
  const handleDelete = (id) => {
    setPatients(patients.filter((p) => p.id !== id));
    setMessage("🗑️ Patient deleted locally.");
  };

  // Mock encrypt/decrypt for demo
  const handleEncrypt = () => {
    const text = JSON.stringify(patients, null, 2);
    const encoded = btoa(unescape(encodeURIComponent(text))); // base64 mock
    setEncrypted(encoded);
    setMessage("🔒 Data 'encrypted' (base64 encoded for demo).");
  };

  const handleDecrypt = () => {
    try {
      const decoded = decodeURIComponent(escape(atob(encrypted)));
      setPatients(JSON.parse(decoded));
      setMessage("🔓 Data 'decrypted' (restored from base64).");
    } catch (err) {
      console.error("Decrypt error:", err);
      setMessage("⚠️ Failed to decode data.");
    }
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">🏥 Admin Dashboard (GitHub API)</h1>

      {message && <div className="admin-message">{message}</div>}

      <div className="form-container">
        <input
          type="text"
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Age"
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />
        <input
          type="text"
          placeholder="Condition"
          onChange={(e) => setForm({ ...form, condition: e.target.value })}
        />
      </div>

      <div className="button-container">
        <button className="btn add" onClick={handleAdd}>➕ Add</button>
        <button className="btn update" onClick={() => patients[0] && handleUpdate(patients[0].id)}>✏️ Update</button>
        <button className="btn delete" onClick={() => patients[0] && handleDelete(patients[0].id)}>🗑️ Delete</button>
        <button className="btn encrypt" onClick={handleEncrypt}>🔒 Encrypt</button>
        <button className="btn decrypt" onClick={handleDecrypt}>🔓 Decrypt</button>
      </div>

      <div className="data-section">
        <h2>Patient List (from GitHub)</h2>
        <pre>{JSON.stringify(patients, null, 2)}</pre>
      </div>

      {encrypted && (
        <div className="data-section">
          <h2>Encrypted Data (Base64)</h2>
          <pre className="encrypted-text">{encrypted}</pre>
        </div>
      )}
    </div>
  );
}
