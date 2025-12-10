import React from "react";
import EditorCard from "./EditorCard";
import { editors } from "../data/editors";

export default function Editors() {
  return (
    <div className="dashboard">
      <section className="section">
        <h2>All Editors</h2>
        <div className="card-grid">
          {editors.map(e => (
            <EditorCard key={e.name} {...e} />
          ))}
        </div>
      </section>
    </div>
  );
}
