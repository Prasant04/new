// src/components/LoginSelection.js
import React from "react";
import { useNavigate } from "react-router-dom";

function LoginSelection() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Select Login Type</h2>
      <button onClick={() => navigate("/AdminLogin")}>Admin Login</button>
      <button onClick={() => navigate("/UserLogin")} style={{ marginLeft: "20px" }}>
        User Login
      </button>
    </div>
  );
}

export default LoginSelection;
