import React, { useState, useEffect } from "react";
import { FaCalendarAlt, FaCheckCircle, FaTimesCircle, FaClock } from "react-icons/fa";
import API from "../services/api";

function Attendance() {
  const [workers, setWorkers] = useState([]);
  const [attendance, setAttendance] = useState({}); // { workerId: status }
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  // Fetch data whenever the date changes
  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  const fetchData = async () => {
    try {
      const workerRes = await API.get("/workers");
      const attendRes = await API.get(`/attendance/${date}`);
      
      setWorkers(workerRes.data || []);
      
      // Map existing attendance records from the database to our state object
      const marked = {};
      if (attendRes.data) {
        attendRes.data.forEach(rec => {
          marked[rec.WorkerId] = rec.status;
        });
      }
      setAttendance(marked);
    } catch (err) {
      console.error("Error loading attendance data:", err);
    }
  };

  const markAttendance = async (workerId, status) => {
    try {
      // Sends to our PostgreSQL 'upsert' route
      await API.post("/attendance", { workerId, date, status });
      setAttendance({ ...attendance, [workerId]: status });
    } catch (err) {
      alert("Failed to save attendance. Check if backend is running.");
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Daily Attendance</h1>
        <div style={styles.datePicker}>
          <FaCalendarAlt style={{ color: "#3b82f6" }} />
          <input 
            type="date" 
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
            style={styles.dateInput} 
          />
        </div>
      </header>

      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th style={styles.th}>Worker Name</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {workers.length > 0 ? (
              workers.map((worker) => (
                <tr key={worker.id} style={styles.tr}>
                  <td style={styles.td}>
                    <p style={styles.name}>{worker.name}</p>
                    <span style={styles.role}>{worker.role}</span>
                  </td>
                  <td style={styles.td}>
                    <span style={{ 
                      ...styles.badge, 
                      backgroundColor: getStatusColor(attendance[worker.id]) 
                    }}>
                      {attendance[worker.id] || "Not Marked"}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.btnGroup}>
                      <button title="Present" onClick={() => markAttendance(worker.id, 'Present')} style={styles.presentBtn}><FaCheckCircle /></button>
                      <button title="Half-Day" onClick={() => markAttendance(worker.id, 'Half-Day')} style={styles.halfBtn}><FaClock /></button>
                      <button title="Absent" onClick={() => markAttendance(worker.id, 'Absent')} style={styles.absentBtn}><FaTimesCircle /></button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" style={{ textAlign: "center", padding: "40px", color: "#94a3b8" }}>
                  No workers found. Please add workers in the Workers tab first.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const getStatusColor = (status) => {
  if (status === 'Present') return '#dcfce7'; // Green
  if (status === 'Half-Day') return '#fef9c3'; // Yellow
  if (status === 'Absent') return '#fee2e2'; // Red
  return '#f1f5f9';
};

const styles = {
  container: { padding: "20px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" },
  title: { fontSize: "24px", fontWeight: "800", color: "#1e293b" },
  datePicker: { display: "flex", alignItems: "center", background: "white", padding: "10px 15px", borderRadius: "12px", border: "1px solid #e2e8f0" },
  dateInput: { border: "none", marginLeft: "10px", outline: "none", fontWeight: "600", color: "#1e293b", cursor: "pointer" },
  card: { background: "white", borderRadius: "20px", padding: "20px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse" },
  tableHeader: { borderBottom: "2px solid #f1f5f9", textAlign: "left" },
  th: { padding: "15px", color: "#64748b", fontSize: "14px" },
  tr: { borderBottom: "1px solid #f8fafc" },
  td: { padding: "15px" },
  name: { margin: 0, fontWeight: "600", color: "#1e293b" },
  role: { fontSize: "12px", color: "#94a3b8" },
  badge: { padding: "5px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "600", color: "#1e293b" },
  btnGroup: { display: "flex", gap: "10px" },
  presentBtn: { border: "none", background: "#dcfce7", color: "#166534", padding: "10px", borderRadius: "8px", cursor: "pointer", transition: "0.2s" },
  halfBtn: { border: "none", background: "#fef9c3", color: "#854d0e", padding: "10px", borderRadius: "8px", cursor: "pointer", transition: "0.2s" },
  absentBtn: { border: "none", background: "#fee2e2", color: "#991b1b", padding: "10px", borderRadius: "8px", cursor: "pointer", transition: "0.2s" }
};

export default Attendance;