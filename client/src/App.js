import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

// Pages
import Dashboard from "./pages/Dashboard";
import Workers from "./pages/Workers";
import Attendance from "./pages/Attendance";
import Salary from "./pages/Salary";
import Advance from "./pages/Advance";

function App() {
  const [open, setOpen] = useState(window.innerWidth > 768);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Responsive logic to handle window resizing
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      // Auto-close sidebar on mobile, auto-open on desktop
      if (mobile) {
        setOpen(false);
      } else {
        setOpen(true);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Calculate the margin for the main content area based on Sidebar state
  const contentMargin = isMobile ? "0" : (open ? "260px" : "80px");

  return (
    <Router>
      <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f8fafc" }}>
        
        {/* Sidebar is now INSIDE Router, fixing the useLocation error */}
        <Sidebar open={open} setOpen={setOpen} />
        
        <div style={{
          flex: 1,
          marginLeft: contentMargin,
          transition: "margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          minWidth: 0, 
        }}>
          
          <Navbar setOpen={setOpen} />
          
          <main style={{ 
            padding: isMobile ? "20px" : "30px", 
            flex: 1,
            width: "100%",
            boxSizing: "border-box" 
          }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/workers" element={<Workers />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/salary" element={<Salary />} />
              <Route path="/advance" element={<Advance />} />
              
              {/* Catch-all for 404 - Page Not Found */}
              <Route path="*" element={
                <div style={{ textAlign: "center", marginTop: "50px" }}>
                  <h2>404 - Page Not Found</h2>
                  <p>The page you are looking for does not exist.</p>
                </div>
              } />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;