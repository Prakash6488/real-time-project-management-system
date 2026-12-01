import React from 'react'
import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function TaskForm({ task, projects, onSave, onCancel }) {
  const { user, sampleMembers } = useApp();

  const [title, setTitle] = useState(task ? task.title : "");
  const [description, setDescription] = useState(task ? task.description : "");
  const [projectId, setProjectId] = useState(
    task ? task.projectId : projects[0]?._id || "",
  );
  const [status, setStatus] = useState(task ? task.status : "TODO");
  const [priority, setPriority] = useState(task ? task.priority : "Medium");
  const [assignee, setAssignee] = useState(
    task ? task.assignee : user ? user.name : "",
  );
  const [dueDate, setDueDate] = useState(task ? task.dueDate : "");

  function submit(e) {
    e.preventDefault();
    if (title.trim() === "") return;

    onSave({
      ...task,
      title: title,
      description: description,
      projectId: projectId,
      status: status,
      priority: priority,
      assignee: assignee,
      dueDate: dueDate,
    });
  }

  return (
    <form className="form-stack" onSubmit={submit}>
      <label>
        Task title
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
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
      <div className="form-grid">
        <label>
          Project
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            required
          >
            {projects.map((p) => (
              <option value={p._id} key={p._id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Assignee
          <select
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
          >
            <option value="">Unassigned</option>
            {sampleMembers.map((m) => (
              <option key={m._id} value={m.name}>
                {m.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>TODO</option>
            <option>IN PROGRESS</option>
            <option>COMPLETED</option>
          </select>
        </label>
        <label>
          Priority
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
        <label>
          Due date
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="button" className="btn secondary" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn primary">
          {task ? "Save task" : "Create task"}
        </button>
      </div>
    </form>
  );
}
