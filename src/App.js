import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SplashScreen from "./components/SplashScreen";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Catalog from "./pages/Catalog";
import Analytics from "./pages/Analytics";
import { ServiceProvider } from "./context/ServiceContext";
import LoginSelection from "./components/LoginSelection";
import AdminLogin from "./components/AdminLogin";
import UserLogin from "./components/UserLogin";
import "./index.css";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <ServiceProvider>
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : (
        <Router>
          <Sidebar />
          <div style={{ marginLeft: "220px", padding: "20px" }}>
            <Routes>
            <Route path="/" element={<LoginSelection />} />
             <Route path="/AdminLogin" element={<AdminLogin />} />
              <Route path="/UserLogin" element={<UserLogin />} />
              <Route path="/" element={<Dashboard />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/analytics" element={<Analytics />} />
            </Routes>
          </div>
        </Router>
      )}
    </ServiceProvider>
  );
}

export default App;
