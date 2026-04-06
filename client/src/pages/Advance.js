import React, { useState, useEffect } from "react";
import { FaMoneyBillWave, FaHistory, FaUserAlt } from "react-icons/fa";
import API from "../services/api";

function Advances() {
  const [workers, setWorkers] = useState([]);
  const [advances, setAdvances] = useState([]);
  const [formData, setFormData] = useState({ workerId: "", amount: "", date: new Date().toISOString().split('T')[0], reason: "" });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const wRes = await API.get("/workers");
    const aRes = await API.get("/advances");
    setWorkers(wRes.data);
    setAdvances(aRes.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/advances", formData);
      alert("Advance recorded!");
      fetchData(); // Refresh list
      setFormData({ ...formData, amount: "", reason: "" });
    } catch (err) {
      alert("Error saving advance");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Advance Payments</h1>
      
      <div style={styles.grid}>
        {/* FORM */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}><FaMoneyBillWave /> Give Advance</h3>
          <form onSubmit={handleSubmit}>
            <select 
              style={styles.input} 
              value={formData.workerId} 
              onChange={(e) => setFormData({...formData, workerId: e.target.value})}
              required
            >
              <option value="">Select Worker</option>
              {workers.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
            </select>
            
            <input 
              type="number" 
              placeholder="Amount (₹)" 
              style={styles.input}
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              required
            />
            
            <input 
              type="text" 
              placeholder="Reason (optional)" 
              style={styles.input}
              value={formData.reason}
              onChange={(e) => setFormData({...formData, reason: e.target.value})}
            />
            
            <button type="submit" style={styles.btn}>Submit Payment</button>
          </form>
        </div>

        {/* HISTORY */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}><FaHistory /> Recent History</h3>
          <div style={styles.list}>
            {advances.map(adv => (
              <div key={adv.id} style={styles.item}>
                <div>
                  <p style={styles.name}>{adv.Worker?.name}</p>
                  <p style={styles.date}>{adv.date} • {adv.reason || 'General'}</p>
                </div>
                <p style={styles.amount}>- ₹{adv.amount}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "20px" },
  title: { fontSize: "26px", fontWeight: "800", color: "#1e293b", marginBottom: "25px" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "25px" },
  card: { background: "white", padding: "25px", borderRadius: "20px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)" },
  cardTitle: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", color: "#334155" },
  input: { width: "100%", padding: "12px", marginBottom: "15px", borderRadius: "10px", border: "1px solid #e2e8f0", outline: "none" },
  btn: { width: "100%", padding: "12px", background: "#ef4444", color: "white", border: "none", borderRadius: "10px", fontWeight: "bold", cursor: "pointer" },
  list: { display: "flex", flexDirection: "column", gap: "10px" },
  item: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", background: "#fff1f2", borderRadius: "12px" },
  name: { margin: 0, fontWeight: "bold", color: "#991b1b" },
  date: { margin: 0, fontSize: "12px", color: "#be123c" },
  amount: { fontWeight: "800", color: "#ef4444" }
};

export default Advances;