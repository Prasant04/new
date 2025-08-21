import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>Smart VAS</h1>
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/catalog">Catalog</Link>
        <Link to="/analytics">Analytics</Link>
      </div>
    </nav>
  );
}
