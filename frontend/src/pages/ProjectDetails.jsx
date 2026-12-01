import React from 'react'
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import ProjectForm from "../components/ProjectForm";
import Modal from "../components/Modal";

export default function ProjectDetails() {
  const { id } = useParams();
  const {
    projects,
    tasks,
    updateProject,
    addTask,
    updateTask,
    deleteTask,
    sampleMembers,
    addMember,
    removeMember,
  } = useApp();
  const project = projects.find((item) => item._id === id);

  const [taskModal, setTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [editProject, setEditProject] = useState(false);

  if (!project) {
    return (
      <div className="empty-state large">
        <h2>Project not found</h2>
        <Link to="/projects" className="btn primary">
          Back to projects
        </Link>
      </div>
    );
  }

  const projectTasks = tasks.filter((task) => task.projectId === id);
  const statuses = ["TODO", "IN PROGRESS", "COMPLETED"];

  function saveTask(task) {
    if (editingTask) updateTask(task);
    else addTask({ ...task, projectId: id });
    setTaskModal(false);
    setEditingTask(null);
  }

  function changeMember(e) {
    if (e.target.value) addMember(id, e.target.value);
  }

  function deleteMember(memberId) {
    removeMember(id, memberId);
  }

  return (
    <>
      <div className="breadcrumbs">
        <Link to="/projects">Projects</Link>
        <span>/</span>
        {project.name}
      </div>
      <div className="page-heading">
        <div>
          <p className="eyebrow">PROJECT DETAILS</p>
          <h1>{project.name}</h1>
          <p className="muted">{project.description}</p>
          <span className="status-pill">{project.status}</span>
        </div>
        <div className="heading-actions">
          <button
            className="btn secondary"
            onClick={() => setEditProject(true)}
          >
            Edit project
          </button>
          <button
            className="btn primary"
            onClick={() => {
              setEditingTask(null);
              setTaskModal(true);
            }}
          >
            ＋ Add task
          </button>
        </div>
      </div>

      <div className="detail-stats">
        <div className="stat-card">
          <span className="muted">Total tasks</span>
          <strong>{projectTasks.length}</strong>
        </div>
        {statuses.map((status) => (
          <div className="stat-card" key={status}>
            <span className="muted">{status}</span>
            <strong>
              {projectTasks.filter((task) => task.status === status).length}
            </strong>
          </div>
        ))}
      </div>

      <section className="section-card member-section">
        <div className="section-heading">
          <div>
            <h2>Project members</h2>
            <p className="muted">People working on this project</p>
          </div>
          <select className="member-select" onChange={changeMember} value="">
            <option value="">＋ Add member</option>
            {sampleMembers.map((member) => (
              <option key={member._id} value={member._id}>
                {member.name}
              </option>
            ))}
          </select>
        </div>
        <div className="member-list">
          {(project.members || []).map((member) => (
            <div className="member-chip" key={member._id}>
              <span className="avatar">
                {member.avatar || member.name.substring(0, 2).toUpperCase()}
              </span>
              <span>
                <b>{member.name}</b>
                <small>{member.email}</small>
              </span>
              <button
                className="icon-btn"
                onClick={() => deleteMember(member._id)}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="section-card">
        <div className="section-heading">
          <div>
            <h2>Project task board</h2>
            <p className="muted">Move tasks between workflow stages</p>
          </div>
        </div>
        <div className="kanban-board">
          {statuses.map((status) => (
            <div className="kanban-column" key={status}>
              <div className="column-heading">
                <b>{status}</b>
                <span>
                  {projectTasks.filter((task) => task.status === status).length}
                </span>
              </div>
              {projectTasks
                .filter((task) => task.status === status)
                .map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={(item) => {
                      setEditingTask(item);
                      setTaskModal(true);
                    }}
                    onDelete={deleteTask}
                    onStatus={updateTask}
                  />
                ))}
              {projectTasks.filter((task) => task.status === status).length ===
                0 && <div className="column-empty">No tasks here</div>}
            </div>
          ))}
        </div>
      </section>

      {taskModal && (
        <Modal
          title={editingTask ? "Edit task" : "Create task"}
          onClose={() => setTaskModal(false)}
        >
          <TaskForm
            task={editingTask}
            projects={[project]}
            onSave={saveTask}
            onCancel={() => setTaskModal(false)}
          />
        </Modal>
      )}
      {editProject && (
        <Modal title="Edit project" onClose={() => setEditProject(false)}>
          <ProjectForm
            project={project}
            onSave={(item) => {
              updateProject(item);
              setEditProject(false);
            }}
            onCancel={() => setEditProject(false)}
          />
        </Modal>
      )}
    </>
  );
}
