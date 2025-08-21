import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaThList,
  FaChartPie,
  FaCogs,
  FaSignOutAlt
} from "react-icons/fa";
import "./Sidebar.css";

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: <FaHome /> },
    { path: "/catalog", label: "Catalog", icon: <FaThList /> },
    { path: "/analytics", label: "Analytics", icon: <FaChartPie /> },
    { path: "/settings", label: "Settings", icon: <FaCogs /> },
  ];

  return (
    <div className="sidebar">
      {/* Profile section */}
      <div className="profile-section">
        <div className="profile-pic">P</div>
        <h3 className="profile-name">Prasant</h3>
        <span className="profile-role">Admin</span>
      </div>

      {/* Navigation */}
      <nav>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}

        {/* Logout button */}
        <Link to="/logout" className="nav-item logout">
          <span className="nav-icon"><FaSignOutAlt /></span>
          <span>Logout</span>
        </Link>
      </nav>
    </div>
  );
}
