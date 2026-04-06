import React from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  FaHome, 
  FaUsers, 
  FaCalendarCheck, 
  FaMoneyBill, 
  FaTimes, 
  FaHandHoldingUsd // 1. Added this icon
} from "react-icons/fa";

function Sidebar({ open, setOpen }) {
  const location = useLocation();
  const isMobile = window.innerWidth <= 768;

  // 2. Updated the menu array to include Advances
  const menu = [
    { name: "Dashboard", path: "/", icon: <FaHome /> },
    { name: "Workers", path: "/workers", icon: <FaUsers /> },
    { name: "Attendance", path: "/attendance", icon: <FaCalendarCheck /> },
    { name: "Advances", path: "/advance", icon: <FaHandHoldingUsd /> }, // Added this line
    { name: "Salary", path: "/salary", icon: <FaMoneyBill /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && open && (
        <div 
          style={styles.overlay} 
          onClick={() => setOpen(false)} 
        />
      )}

      <div style={{
        ...styles.sidebar,
        width: open ? "260px" : (isMobile ? "0" : "80px"),
        left: (isMobile && !open) ? "-260px" : "0",
        opacity: (isMobile && !open) ? 0 : 1,
      }}>
        <div style={styles.logoContainer}>
          <h2 style={styles.logoText}>{open || !isMobile ? (open ? "SmartWage" : "SW") : ""}</h2>
          {isMobile && open && (
            <button style={styles.closeBtn} onClick={() => setOpen(false)}>
              <FaTimes />
            </button>
          )}
        </div>

        <nav style={styles.nav}>
          {menu.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.name} 
                to={item.path} 
                onClick={() => isMobile && setOpen(false)} 
                style={{
                  ...styles.link,
                  background: isActive ? "linear-gradient(90deg, #3b82f6 0%, #2563eb 100%)" : "transparent",
                  boxShadow: isActive ? "0 4px 12px rgba(37, 99, 235, 0.2)" : "none",
                }}
              >
                <span style={{ 
                  ...styles.icon, 
                  color: isActive ? "white" : "#94a3b8" 
                }}>
                  {item.icon}
                </span>
                {open && <span style={{ fontWeight: isActive ? "600" : "400" }}>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}

const styles = {
  sidebar: {
    position: "fixed",
    top: 0,
    height: "100vh",
    background: "#0f172a",
    color: "white",
    padding: "24px 15px",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    zIndex: 1001,
    overflow: "hidden",
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.6)",
    zIndex: 1000,
  },
  logoContainer: { 
    display: "flex", 
    justifyContent: "space-between", 
    alignItems: "center", 
    marginBottom: "40px" 
  },
  logoText: { 
    fontSize: "22px", 
    fontWeight: "bold", 
    color: "#3b82f6", 
    margin: 0 
  },
  closeBtn: { 
    background: "none", 
    border: "none", 
    color: "white", 
    fontSize: "20px",
    cursor: "pointer"
  },
  nav: { 
    display: "flex", 
    flexDirection: "column", 
    gap: "10px" 
  },
  link: { 
    display: "flex", 
    alignItems: "center", 
    padding: "12px 15px", 
    borderRadius: "12px", 
    color: "white", 
    textDecoration: "none",
    transition: "0.2s"
  },
  icon: { 
    fontSize: "20px", 
    marginRight: "15px", 
    display: "flex", 
    alignItems: "center" 
  },
};

export default Sidebar;