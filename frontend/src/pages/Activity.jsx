import React from 'react'
import { useApp } from "../context/AppContext";

export default function Activity() {
  const { activities } = useApp();

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">WORKSPACE</p>
          <h1>Activity feed</h1>
          <p className="muted">
            A timeline of what's happening in your workspace.
          </p>
        </div>
      </div>
      <section className="section-card">
        <div className="activity-list full-activity">
          {activities.map((activity) => (
            <div className="activity-item" key={activity._id}>
              <span className="activity-avatar">
                {activity.userName?.substring(0, 1) || "T"}
              </span>
              <div>
                <b>{activity.userName}</b>
                <p>{activity.text}</p>
                <small>{new Date(activity.createdAt).toLocaleString()}</small>
              </div>
            </div>
          ))}
          {activities.length === 0 && (
            <div className="empty-state">
              <h3>No activity yet</h3>
              <p>Project and task updates will appear here.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
