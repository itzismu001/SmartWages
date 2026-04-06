import React from "react";
import { FaBars, FaSearch, FaBell, FaUserCircle } from "react-icons/fa";

function Navbar({ setOpen }) {
  return (
    <nav style={styles.navbar}>
      <div style={styles.leftSection}>
        <button style={styles.menuBtn} onClick={() => setOpen((prev) => !prev)}>
          <FaBars />
        </button>
        
        {/* Modern Search Bar - Fills the empty space */}
        <div style={styles.searchWrapper}>
          <FaSearch style={styles.searchIcon} />
          <input placeholder="Search workers or transactions..." style={styles.searchInput} />
        </div>
      </div>

      <div style={styles.rightSection}>
        <div style={styles.iconBadge}>
          <FaBell />
          <span style={styles.dot}></span>
        </div>
        <div style={styles.profileCard}>
          <div style={styles.avatar}>AD</div>
          <div style={styles.profileText}>
            <span style={styles.userName}>Admin User</span>
            <span style={styles.userRole}>Owner</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    height: "80px",
    padding: "0 40px",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid #f1f5f9",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  leftSection: { display: "flex", alignItems: "center", gap: "25px" },
  menuBtn: {
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "10px 14px",
    fontSize: "18px",
    color: "#475569",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    transition: "0.2s",
  },
  searchWrapper: {
    display: "flex",
    alignItems: "center",
    background: "#f1f5f9",
    padding: "10px 16px",
    borderRadius: "14px",
    width: "320px",
    gap: "12px",
  },
  searchInput: { border: "none", background: "transparent", outline: "none", width: "100%", fontSize: "14px", color: "#1e293b" },
  searchIcon: { color: "#94a3b8", fontSize: "14px" },
  rightSection: { display: "flex", alignItems: "center", gap: "25px" },
  iconBadge: { position: "relative", color: "#64748b", fontSize: "20px", cursor: "pointer" },
  dot: { position: "absolute", top: "-2px", right: "-2px", width: "8px", height: "8px", background: "#ef4444", borderRadius: "50%", border: "2px solid white" },
  profileCard: { display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" },
  avatar: { width: "40px", height: "40px", borderRadius: "12px", background: "#3b82f6", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px" },
  profileText: { display: "flex", flexDirection: "column" },
  userName: { fontSize: "14px", fontWeight: "700", color: "#1e293b" },
  userRole: { fontSize: "11px", color: "#94a3b8", fontWeight: "600" },
};

export default Navbar;