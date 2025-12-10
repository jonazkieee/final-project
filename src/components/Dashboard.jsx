import React from "react";
import EditorCard from "./EditorCard";
import ProjectCard from "./ProjectCard";
import { editors } from "../data/editors";
import { projects } from "../data/projects";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <section className="section">
        <h2>Available Editors</h2>
        <div className="card-grid">
          {editors.filter(e => e.status !== "on-leave").map(e => (
            <EditorCard key={e.name} {...e} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Ongoing Projects</h2>
        <div className="card-grid">
          {projects.filter(p => p.status === "Ongoing").map(p => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </section>
    </div>
  );
}
