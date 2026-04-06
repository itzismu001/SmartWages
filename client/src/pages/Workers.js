import React, { useState, useEffect } from "react";
import { FaUserPlus, FaPhone, FaUserTag, FaRupeeSign, FaTrash } from "react-icons/fa";
import API from "../services/api";

function Workers() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    role: "General",
    dailyWage: ""
  });

  // 1. Load Workers from PostgreSQL on page load
  useEffect(() => {
    fetchWorkers();
  }, []);

  const fetchWorkers = async () => {
    try {
      const response = await API.get("/workers");
      setWorkers(response.data);
      setLoading(false);
    } catch (err) {
      console.error("Fetch error:", err);
      setLoading(false);
    }
  };

  // 2. Handle Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Save New Worker to Database
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.dailyWage) return alert("Please fill details");

    try {
      const res = await API.post("/workers", formData);
      setWorkers([...workers, res.data]); // Update UI
      setFormData({ name: "", phone: "", role: "General", dailyWage: "" }); // Reset form
    } catch (err) {
      alert("Error saving worker");
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Worker Management</h1>
        <p style={{ color: "#64748b" }}>Add and manage your workforce data.</p>
      </header>

      <div style={styles.mainGrid}>
        {/* ADD WORKER FORM */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}><FaUserPlus style={{marginRight: "10px"}}/> Add New Worker</h3>
          <form onSubmit={handleSubmit}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Full Name</label>
              <div style={styles.inputWrapper}>
                <FaUserTag style={styles.inputIcon} />
                <input name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Mohammed Ismail" style={styles.input} />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Phone Number</label>
              <div style={styles.inputWrapper}>
                <FaPhone style={styles.inputIcon} />
                <input name="phone" value={formData.phone} onChange={handleChange} placeholder="10 digit mobile" style={styles.input} />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Daily Wage (₹)</label>
              <div style={styles.inputWrapper}>
                <FaRupeeSign style={styles.inputIcon} />
                <input name="dailyWage" type="number" value={formData.dailyWage} onChange={handleChange} placeholder="e.g. 800" style={styles.input} />
              </div>
            </div>

            <button type="submit" style={styles.submitBtn}>Save to Database</button>
          </form>
        </div>

        {/* WORKER LIST */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Current Staff ({workers.length})</h3>
          {loading ? <p>Connecting to Postgres...</p> : (
            <div style={styles.workerList}>
              {workers.map((worker) => (
                <div key={worker.id} style={styles.workerRow}>
                  <div style={styles.avatar}>{worker.name.charAt(0)}</div>
                  <div style={{ flex: 1 }}>
                    <p style={styles.workerName}>{worker.name}</p>
                    <p style={styles.workerSub}>{worker.role} • ₹{worker.dailyWage}/day</p>
                  </div>
                  <button style={styles.deleteBtn}><FaTrash /></button>
                </div>
              ))}
              {workers.length === 0 && <p style={{textAlign: 'center', color: '#94a3b8'}}>No workers found in database.</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "0", fontFamily: "'Inter', sans-serif" },
  header: { marginBottom: "30px" },
  title: { fontSize: "26px", fontWeight: "800", color: "#1e293b", margin: 0 },
  mainGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "30px" },
  card: { background: "white", padding: "25px", borderRadius: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.03)", border: "1px solid #f1f5f9" },
  cardTitle: { fontSize: "18px", fontWeight: "700", color: "#1e293b", marginBottom: "25px", display: "flex", alignItems: "center" },
  inputGroup: { marginBottom: "20px" },
  label: { display: "block", fontSize: "13px", fontWeight: "600", color: "#64748b", marginBottom: "8px" },
  inputWrapper: { display: "flex", alignItems: "center", background: "#f8fafc", borderRadius: "12px", border: "1px solid #e2e8f0", padding: "0 15px" },
  inputIcon: { color: "#94a3b8", fontSize: "14px" },
  input: { width: "100%", background: "transparent", border: "none", padding: "12px 10px", outline: "none", fontSize: "14px", color: "#1e293b" },
  submitBtn: { width: "100%", background: "#3b82f6", color: "white", border: "none", padding: "14px", borderRadius: "12px", fontWeight: "700", cursor: "pointer", marginTop: "10px" },
  workerList: { display: "flex", flexDirection: "column", gap: "12px" },
  workerRow: { display: "flex", alignItems: "center", gap: "15px", padding: "12px", borderRadius: "16px", background: "#f8fafc" },
  avatar: { width: "40px", height: "40px", borderRadius: "10px", background: "#3b82f6", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" },
  workerName: { margin: 0, fontWeight: "600", fontSize: "14px", color: "#1e293b" },
  workerSub: { margin: 0, fontSize: "12px", color: "#64748b" },
  deleteBtn: { background: "none", border: "none", color: "#ef4444", cursor: "pointer", padding: "10px" }
};

export default Workers;