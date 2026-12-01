import React from "react";
import { Link } from "react-router-dom";

export default function ProjectCard({
  project,
  count,
  onEdit,
  onDelete,
  showActions = true,
}) {
  return (
    <article className="project-card">
      <div className="card-top">
        <span className="project-icon">▣</span>
        <span className="status-pill">{project.status}</span>
      </div>
      <Link className="card-title" to={"/projects/" + project._id}>
        {project.name}
      </Link>
      <p className="muted description">
        {project.description || "No description added yet."}
      </p>
      <div className="card-footer">
        <div className="avatar-stack">
          {(project.members || []).map((member) => (
            <span className="avatar mini" title={member.name} key={member._id}>
              {member.avatar || member.name.substring(0, 2).toUpperCase()}
            </span>
          ))}
        </div>
        <span className="muted tiny">{count} tasks</span>
        {showActions && (
          <div className="card-actions">
            <button onClick={() => onEdit(project)} title="Edit project">
              ✎
            </button>
            <button
              onClick={() => onDelete(project._id)}
              title="Delete project"
            >
              ⌫
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
