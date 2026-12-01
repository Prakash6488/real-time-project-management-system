import React from 'react'
import { useState } from "react";
import { useApp } from "../context/AppContext";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import Modal from "../components/Modal";

const statuses = ["TODO", "IN PROGRESS", "COMPLETED"];

export default function Tasks() {
  const { tasks, projects, addTask, updateTask, deleteTask } = useApp();
  const [search, setSearch] = useState("");
  const [projectFilter, setProjectFilter] = useState("All projects");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = tasks.filter(function (task) {
    const text = (
      task.title +
      " " +
      task.description +
      " " +
      task.assignee
    ).toLowerCase();
    const searchMatch = text.includes(search.toLowerCase());
    const projectMatch =
      projectFilter === "All projects" || task.projectId === projectFilter;
    return searchMatch && projectMatch;
  });

  function saveTask(task) {
    if (editing) updateTask(task);
    else addTask(task);
    setModal(false);
    setEditing(null);
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">WORKSPACE</p>
          <h1>Task board</h1>
          <p className="muted">Track tasks from start to completion.</p>
        </div>
        <button
          className="btn primary"
          onClick={() => {
            setEditing(null);
            setModal(true);
          }}
        >
          ＋ Create task
        </button>
      </div>
      <div className="toolbar">
        <input
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks, assignees..."
        />
        <select
          value={projectFilter}
          onChange={(e) => setProjectFilter(e.target.value)}
        >
          <option>All projects</option>
          {projects.map((project) => (
            <option key={project._id} value={project._id}>
              {project.name}
            </option>
          ))}
        </select>
        <span className="muted small">{filtered.length} tasks</span>
      </div>
      <div className="kanban-board">
        {statuses.map((status) => (
          <section className="kanban-column" key={status}>
            <div className="column-heading">
              <b>{status}</b>
              <span>
                {filtered.filter((task) => task.status === status).length}
              </span>
            </div>
            {filtered
              .filter((task) => task.status === status)
              .map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={(item) => {
                    setEditing(item);
                    setModal(true);
                  }}
                  onDelete={deleteTask}
                  onStatus={updateTask}
                />
              ))}
            {filtered.filter((task) => task.status === status).length === 0 && (
              <div className="column-empty">No tasks in this stage</div>
            )}
          </section>
        ))}
      </div>
      {modal && (
        <Modal
          title={editing ? "Edit task" : "Create task"}
          onClose={() => setModal(false)}
        >
          <TaskForm
            task={editing}
            projects={projects}
            onSave={saveTask}
            onCancel={() => setModal(false)}
          />
        </Modal>
      )}
    </>
  );
}
