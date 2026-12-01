import React from 'react'
import { useState } from "react";
import { useApp } from "../context/AppContext";
import ProjectCard from "../components/ProjectCard";
import Modal from "../components/Modal";
import ProjectForm from "../components/ProjectForm";

export default function Projects() {
  const {
    projects,
    tasks,
    addProject,
    updateProject,
    deleteProject,
    setNotice,
  } = useApp();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = projects.filter(function (project) {
    const text = (project.name + " " + project.description).toLowerCase();
    const searchMatch = text.includes(search.toLowerCase());
    const statusMatch = status === "All" || project.status === status;
    return searchMatch && statusMatch;
  });

  function saveProject(project) {
    if (editing) updateProject(project);
    else addProject(project);
    setModal(false);
    setEditing(null);
  }

  function removeProject(id) {
    if (window.confirm("Delete this project and its tasks?")) {
      deleteProject(id);
    }
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">WORKSPACE</p>
          <h1>Projects</h1>
          <p className="muted">Plan, organize and track your team's work.</p>
        </div>
        <button
          className="btn primary"
          onClick={() => {
            setEditing(null);
            setModal(true);
          }}
        >
          ＋ Create project
        </button>
      </div>
      <div className="toolbar">
        <input
          className="search-input"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>All</option>
          <option>Planning</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <span className="muted small">{filtered.length} projects</span>
      </div>
      <div className="project-grid">
        {filtered.map((project) => (
          <ProjectCard
            key={project._id}
            project={project}
            count={
              tasks.filter((task) => task.projectId === project._id).length
            }
            onEdit={(item) => {
              setEditing(item);
              setModal(true);
            }}
            onDelete={removeProject}
          />
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="empty-state large">
          <h3>No projects found</h3>
          <p>Create your first project.</p>
        </div>
      )}
      {modal && (
        <Modal
          title={editing ? "Edit project" : "Create a project"}
          onClose={() => setModal(false)}
        >
          <ProjectForm
            project={editing}
            onSave={saveProject}
            onCancel={() => setModal(false)}
          />
        </Modal>
      )}
    </>
  );
}
