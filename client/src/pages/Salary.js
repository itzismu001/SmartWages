import React, { useState, useEffect } from "react";
import { FaFileInvoiceDollar, FaPrint, FaCalculator } from "react-icons/fa";
import API from "../services/api";

function Salary() {
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSalaryReport();
  }, []);

  const fetchSalaryReport = async () => {
    try {
      const res = await API.get("/salary-report");
      setReport(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Salary Error:", err);
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>Payroll Summary</h1>
          <p style={{ color: "#64748b" }}>Automatic calculation based on attendance and advances.</p>
        </div>
        <button onClick={() => window.print()} style={styles.printBtn}>
          <FaPrint /> Print Report
        </button>
      </header>

      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th style={styles.th}>Worker</th>
              <th style={styles.th}>Rate</th>
              <th style={styles.th}>Days</th>
              <th style={styles.th}>Gross (₹)</th>
              <th style={styles.th}>Advances (₹)</th>
              <th style={styles.th}>Net Payable (₹)</th>
            </tr>
          </thead>
          <tbody>
            {report.map((item) => (
              <tr key={item.id} style={styles.tr}>
                <td style={styles.td}>
                  <p style={styles.name}>{item.name}</p>
                </td>
                <td style={styles.td}>₹{item.dailyWage}</td>
                <td style={styles.td}>{item.presentDays}</td>
                <td style={styles.td}>₹{item.grossSalary}</td>
                <td style={{ ...styles.td, color: "#ef4444", fontWeight: "600" }}>
                  - ₹{item.totalAdvances}
                </td>
                <td style={{ ...styles.td, color: "#10b981", fontWeight: "800", fontSize: "16px" }}>
                  ₹{item.netSalary}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {report.length === 0 && !loading && (
          <p style={{ textAlign: "center", padding: "40px", color: "#94a3b8" }}>
            No data available. Mark attendance to see calculations.
          </p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "20px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" },
  title: { fontSize: "26px", fontWeight: "800", color: "#1e293b", margin: 0 },
  printBtn: { display: "flex", alignItems: "center", gap: "8px", background: "#334155", color: "white", border: "none", padding: "10px 20px", borderRadius: "10px", cursor: "pointer", fontWeight: "600" },
  card: { background: "white", borderRadius: "20px", padding: "10px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)", border: "1px solid #f1f5f9" },
  table: { width: "100%", borderCollapse: "collapse" },
  tableHeader: { textAlign: "left", background: "#f8fafc" },
  th: { padding: "15px", color: "#64748b", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.5px" },
  tr: { borderBottom: "1px solid #f1f5f9" },
  td: { padding: "18px 15px", fontSize: "14px", color: "#334155" },
  name: { margin: 0, fontWeight: "700", color: "#1e293b" }
};

export default Salary;