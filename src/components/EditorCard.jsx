import React from "react";

export default function EditorCard({ name, skills, status }) {
  const statusColor =
    status === "Available" ? "#4CAF50" :
    status === "Busy" ? "#FFC107" : "#B0BEC5";

  return (
    <div className="editor-card">
      <h3>{name}</h3>
      <p>{skills}</p>
      <span className="status" style={{ backgroundColor: statusColor }}>{status}</span>
    </div>
  );
}
