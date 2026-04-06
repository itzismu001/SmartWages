import React, { useState, useEffect } from "react";
import { FaUsers, FaCalendarCheck, FaMoneyBillWave, FaChartLine, FaWallet } from "react-icons/fa";
import API from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({
    totalWorkers: 0,
    todayPresent: 0,
    totalAdvances: 0,
    totalPayable: 0, // New Stat added
    recentAdvances: []
  });

  useEffect(() => {
    API.get("/dashboard-stats")
      .then(res => setStats(res.data))
      .catch(err => console.error("Dashboard Stats Error:", err));
  }, []);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Project Overview</h1>
        <p style={{ color: "#64748b", marginTop: "5px" }}>Real-time summary of your workforce and finances.</p>
      </header>
      
      {/* STATS ROW */}
      <div style={styles.statsGrid}>
        {/* CARD 1: TOTAL WORKERS */}
        <div style={{ ...styles.statCard, borderLeft: "6px solid #3b82f6" }}>
          <div style={styles.iconCircle}><FaUsers style={{ color: "#3b82f6" }} /></div>
          <div>
            <p style={styles.statLabel}>Total Workers</p>
            <h2 style={styles.statValue}>{stats.totalWorkers}</h2>
          </div>
        </div>

        {/* CARD 2: TODAY'S ATTENDANCE */}
        <div style={{ ...styles.statCard, borderLeft: "6px solid #10b981" }}>
          <div style={styles.iconCircle}><FaCalendarCheck style={{ color: "#10b981" }} /></div>
          <div>
            <p style={styles.statLabel}>Today Present</p>
            <h2 style={styles.statValue}>{stats.todayPresent}</h2>
          </div>
        </div>

        {/* CARD 3: TOTAL ADVANCES */}
        <div style={{ ...styles.statCard, borderLeft: "6px solid #ef4444" }}>
          <div style={styles.iconCircle}><FaMoneyBillWave style={{ color: "#ef4444" }} /></div>
          <div>
            <p style={styles.statLabel}>Total Advances</p>
            <h2 style={{ ...styles.statValue, color: "#ef4444" }}>₹{stats.totalAdvances}</h2>
          </div>
        </div>

        {/* CARD 4: TOTAL TO BE PAID (NEW) */}
        <div style={{ ...styles.statCard, borderLeft: "6px solid #f59e0b" }}>
          <div style={{ ...styles.iconCircle, backgroundColor: "#fff7ed" }}>
            <FaWallet style={{ color: "#f59e0b" }} />
          </div>
          <div>
            <p style={styles.statLabel}>Total to be Paid</p>
            <h2 style={{ ...styles.statValue, color: "#b45309" }}>₹{stats.totalPayable}</h2>
          </div>
        </div>
      </div>

      {/* RECENT ACTIVITY SECTION */}
      <div style={styles.contentGrid}>
        <div style={styles.mainCard}>
          <h3 style={styles.cardTitle}><FaChartLine /> Recent Advance Payments</h3>
          <div style={styles.list}>
            {stats.recentAdvances.length > 0 ? (
              stats.recentAdvances.map(adv => (
                <div key={adv.id} style={styles.listItem}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={styles.smallAvatar}>{adv.Worker?.name.charAt(0)}</div>
                    <span>{adv.Worker?.name}</span>
                  </div>
                  <span style={{ fontWeight: "bold", color: "#ef4444" }}>- ₹{adv.amount}</span>
                </div>
              ))
            ) : (
              <p style={{ color: '#94a3b8', textAlign: 'center', padding: '20px' }}>No recent transactions recorded.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "20px", fontFamily: "'Inter', sans-serif" },
  header: { marginBottom: "30px" },
  title: { fontSize: "28px", fontWeight: "800", color: "#1e293b", margin: 0 },
  statsGrid: { 
    display: "grid", 
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", 
    gap: "20px", 
    marginBottom: "30px" 
  },
  statCard: { 
    background: "white", 
    padding: "20px", 
    borderRadius: "16px", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.03)", 
    display: "flex", 
    alignItems: "center", 
    gap: "15px" 
  },
  iconCircle: {
    width: "45px",
    height: "45px",
    borderRadius: "12px",
    backgroundColor: "#f8fafc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px"
  },
  statLabel: { margin: 0, color: "#64748b", fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" },
  statValue: { margin: 0, fontSize: "24px", fontWeight: "800", color: "#1e293b" },
  contentGrid: { display: "grid", gridTemplateColumns: "1fr", gap: "25px" },
  mainCard: { 
    background: "white", 
    padding: "25px", 
    borderRadius: "24px", 
    boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
    border: "1px solid #f1f5f9"
  },
  cardTitle: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "25px", fontSize: "18px", fontWeight: "700", color: "#334155" },
  list: { display: "flex", flexDirection: "column", gap: "12px" },
  listItem: { 
    display: "flex", 
    justifyContent: "space-between", 
    alignItems: "center", 
    padding: "12px 18px", 
    background: "#f8fafc", 
    borderRadius: "12px", 
    fontSize: "14px",
    border: "1px solid #f1f5f9"
  },
  smallAvatar: {
    width: "30px",
    height: "30px",
    borderRadius: "8px",
    background: "#e2e8f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: "bold",
    color: "#475569"
  }
};

export default Dashboard;