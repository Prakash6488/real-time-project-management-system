import React from 'react'
import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function ProjectForm({ project, onSave, onCancel }) {
  const { user } = useApp();

  const [name, setName] = useState(project ? project.name : "");
  const [description, setDescription] = useState(
    project ? project.description : "",
  );
  const [status, setStatus] = useState(project ? project.status : "Planning");

  function submit(e) {
    e.preventDefault();

    if (name.trim() === "") return;

    onSave({
      ...project,
      name: name,
      description: description,
      status: status,
      members: project ? project.members : [user],
    });
  }

  return (
    <form onSubmit={submit} className="form-stack">
      <label>
        Project name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>
      <label>
        Description
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
        />
      </label>
      <label>
        Status
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Planning</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </label>
      <div className="form-actions">
        <button type="button" className="btn secondary" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn primary">
          {project ? "Save changes" : "Create project"}
        </button>
      </div>
    </form>
  );
}
