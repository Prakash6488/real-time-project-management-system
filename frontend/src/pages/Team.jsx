import React from 'react'
import { useApp } from "../context/AppContext";

export default function Team() {
  const { projects, onlineUsers, sampleMembers } = useApp();

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">WORKSPACE</p>
          <h1>Team</h1>
          <p className="muted">Workspace members and their availability.</p>
        </div>
        <span className="online-summary">
          <i /> {onlineUsers.length} online
        </span>
      </div>
      <div className="team-grid">
        {sampleMembers.map((member) => {
          const online = onlineUsers.some((user) => user.id === member._id);
          const memberProjects = projects.filter((project) =>
            (project.members || []).some((item) => item._id === member._id),
          );
          return (
            <article className="team-card" key={member._id}>
              <div className="team-person">
                <span className="avatar large-avatar">
                  {member.avatar || member.name.substring(0, 2).toUpperCase()}
                </span>
                <span className={online ? "presence online" : "presence"} />
              </div>
              <h3>{member.name}</h3>
              <p className="muted">{member.email}</p>
              <span className={online ? "online-label" : "offline-label"}>
                {online ? "Online now" : "Offline"}
              </span>
              <div className="team-projects">
                <b>{memberProjects.length}</b>
                <span>Projects</span>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
