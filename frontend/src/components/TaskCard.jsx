import React from 'react'
export default function TaskCard({ task, onEdit, onDelete, onStatus }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={"priority " + task.priority.toLowerCase()}>
          {task.priority} priority
        </span>
        <button className="dots" onClick={() => onEdit(task)}>
          Edit
        </button>
      </div>
      <b>{task.title}</b>
      <p className="muted description">
        {task.description || "No description added."}
      </p>
      <div className="task-meta">
        <span>♙ {task.assignee || "Unassigned"}</span>
        {task.dueDate && <span>◷ {task.dueDate}</span>}
      </div>
      <div className="task-bottom">
        <select
          value={task.status}
          onChange={(e) => onStatus({ ...task, status: e.target.value })}
        >
          <option>TODO</option>
          <option>IN PROGRESS</option>
          <option>COMPLETED</option>
        </select>
        <button className="text-btn" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
