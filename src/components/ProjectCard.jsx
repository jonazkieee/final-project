import React from "react";

export default function ProjectCard({ title, deadline, status }) {
  const statusColor =
    status === "Ongoing" ? "#2196F3" :
    status === "Pending" ? "#FFC107" : "#4CAF50";

  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>Deadline: {deadline}</p>
      <span className="status" style={{ backgroundColor: statusColor }}>{status}</span>
    </div>
  );
}
