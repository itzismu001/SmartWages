import React from "react";

function WorkerDetails() {
  return (
    <div style={styles.container}>
      <h2>Worker Profile</h2>

      {/* Card 1 */}
      <div style={styles.card}>
        <h3>Basic Information</h3>
        <div style={styles.grid}>
          <p><strong>Name:</strong> Mohammed Ismail</p>
          <p><strong>Phone:</strong> 9876543210</p>
          <p><strong>Role:</strong> Painter</p>
          <p><strong>Daily Wage:</strong> ₹500</p>
        </div>
      </div>

      {/* Card 2 */}
      <div style={styles.card}>
        <h3>Work Summary</h3>
        <div style={styles.grid}>
          <p><strong>Total Days:</strong> 20</p>
          <p><strong>Night Shifts:</strong> 3</p>
          <p><strong>Half Days:</strong> 2</p>
        </div>
      </div>

      {/* Card 3 */}
      <div style={styles.card}>
        <h3>Payment Info</h3>
        <div style={styles.grid}>
          <p><strong>Total Salary:</strong> ₹10,000</p>
          <p><strong>Advance:</strong> ₹3,000</p>
          <p><strong>Final Pay:</strong> ₹7,000</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    background: "#f8fafc",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "10px",
  },
};

export default WorkerDetails;