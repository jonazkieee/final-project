import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Header({ toggleSidebar }) {
  const { logout } = useAuth();

  return (
    <header className="header">
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <h1>Dashboard Overview</h1>
      </div>

      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        {/* Timer removed */}
        <button onClick={logout} style={{ padding: "8px 14px" }}>
          Logout
        </button>
      </div>
    </header>
  );
}
