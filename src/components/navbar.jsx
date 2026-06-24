import React, { useState } from "react";
import "./navbar.css";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "User";
  const role = localStorage.getItem("role") || "user"; 

  const [isAdminMenuOpen, setIsAdminMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="main-content">
      <nav className="navbar bg-primary-100">
        
        {/* 🛡️ BRAND LOGO SECTION (Left-Aligned Icon + Title text combo) */}
        <div 
          className="navbar-logo" 
          onClick={() => navigate("/choose")} 
          style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}
        >
          {/* Custom Secure Network Shield Vector Icon */}
          <svg 
            width="26" 
            height="30" 
            viewBox="0 0 28 32" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M14 0L0 6.22222V14.2222C0 22.4444 5.88889 29.8889 14 32C22.1111 29.8889 28 22.4444 28 14.2222V6.22222L14 0Z" 
              fill="#2596be" 
            />
            <circle cx="14" cy="12" r="2.5" fill="white" />
            <circle cx="9" cy="18" r="2.5" fill="white" />
            <circle cx="19" cy="18" r="2.5" fill="white" />
            <line x1="14" y1="12" x2="9" y2="18" stroke="white" strokeWidth="1.5" />
            <line x1="14" y1="12" x2="19" y2="18" stroke="white" strokeWidth="1.5" />
            <line x1="9" y1="18" x2="19" y2="18" stroke="white" strokeWidth="1.5" />
            <path 
              d="M21 7.5L23.5 10L27.5 5" 
              stroke="#ffffff" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>

          {/* Heading Logo Title Text */}
          <h2 style={{ fontSize: "20px", display: "flex", margin: "0", color: "#1E1E2D" }}>
            <span style={{ fontWeight: "700" }}>Insurance</span>
            <span style={{ fontWeight: "400", color: "#6C6C61", marginLeft: "2px" }}>CRM</span>
          </h2>
        </div>

        {/* Center: Search Bar */}
        <div className="navbar-search">
          <input type="text" placeholder="Search" />
        </div>

        {/* Right Side Icons */}
        <div className="navbar-icons">
          <button onClick={handleBack} className="nav-btn">⬅ Back</button>
          <span className="icon" title="Settings" onClick={() => alert('Settings Coming Soon!')} style={{ cursor: 'pointer' }}>⚙️</span>
          <span className="icon" title="Notifications" onClick={() => alert('No new notifications')} style={{ cursor: 'pointer' }}>🔔</span>
        </div>

        {/* PROFILE & ADMIN CONTROLS SECTION */}
        <div className="navbar-profile" style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          
          <div className="profile-info" style={{ textAlign: "right" }}>
            <span className="profile-name">{username}</span>
            <span className="profile-role" style={{ textTransform: 'capitalize' }}>{role}</span>
          </div>

          {/* DYNAMIC CHECK: Show admin menu only to Admin user role type */}
          {role === "admin" && (
            <div style={{ position: "relative" }}>
              <button 
                onClick={() => setIsAdminMenuOpen(!isAdminMenuOpen)} 
                className="nav-btn"
                style={{
                  backgroundColor: "#232533",
                  color: "#ffffff",
                  border: "1px solid #eeeee4",
                  borderRadius: "5px",
                  padding: "6px 12px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "13px"
                }}
              >
                👑 Admin Panel {isAdminMenuOpen ? "▲" : "▼"}
              </button>

              {/* Dropdown Menu Options */}
              {isAdminMenuOpen && (
                <div 
                  style={{
                    position: "absolute",
                    right: "0",
                    top: "40px",
                    backgroundColor: "#ffffff",
                    minWidth: "240px",
                    boxShadow: "0px 8px 16px rgba(0,0,0,0.15)",
                    borderRadius: "8px",
                    padding: "10px 0",
                    zIndex: "1000",
                    border: "1px solid #CDCDE0",
                    textAlign: "left"
                  }}
                >
                  <div style={{ padding: "8px 15px", borderBottom: "1px solid #eeeee4", backgroundColor: "#f9f9f9" }}>
                    <span style={{ fontSize: "11px", color: "#6C6C61", fontWeight: "bold", textTransform: "uppercase" }}>Insurance Operations</span>
                  </div>

                  <div 
                    onClick={() => { navigate("/admin/agents"); setIsAdminMenuOpen(false); }}
                    style={{ padding: "10px 15px", color: "#1E1E2D", cursor: "pointer", fontSize: "14px" }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = "#eeeee4"}
                    onMouseLeave={(e) => e.target.style.backgroundColor = "transparent"}
                  >
                    👥 Manage Insurance Agents
                  </div>

                  <div 
                    onClick={() => { navigate("/admin/all-policies"); setIsAdminMenuOpen(false); }}
                    style={{ padding: "10px 15px", color: "#1E1E2D", cursor: "pointer", fontSize: "14px" }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = "#eeeee4"}
                    onMouseLeave={(e) => e.target.style.backgroundColor = "transparent"}
                  >
                    📜 Master Policies Ledger
                  </div>

                  <div 
                    onClick={() => { navigate("/admin/claims"); setIsAdminMenuOpen(false); }}
                    style={{ padding: "10px 15px", color: "#1E1E2D", cursor: "pointer", fontSize: "14px" }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = "#eeeee4"}
                    onMouseLeave={(e) => e.target.style.backgroundColor = "transparent"}
                  >
                    🚨 Claims Dispatch Management
                  </div>

                  <div 
                    onClick={() => { navigate("/admin/revenue"); setIsAdminMenuOpen(false); }}
                    style={{ padding: "10px 15px", color: "#1E1E2D", cursor: "pointer", fontSize: "14px" }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = "#eeeee4"}
                    onMouseLeave={(e) => e.target.style.backgroundColor = "transparent"}
                  >
                    💸 Premium & Financial Audits
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Logout Button */}
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;