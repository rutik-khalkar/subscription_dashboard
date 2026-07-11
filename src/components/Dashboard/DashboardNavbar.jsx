import React from "react";
import { useNavigate } from "react-router-dom";

const DashboardNavbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("authToken");
    navigate("/");
  };

  return (
    <header className="dashboard-navbar">
      <h1>Subscription Dashboard</h1>

      <button className="logout-button" onClick={logout}>
        Logout
      </button>
    </header>
  );
};

export default DashboardNavbar;
