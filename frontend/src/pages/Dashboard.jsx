import React from 'react'
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import ProjectCard from "../components/ProjectCard";
import TaskCard from "../components/TaskCard";

export default function Dashboard() {
  const {
    user,
    projects,
    tasks,
    activities,
    onlineUsers,
    updateTask,
    deleteTask,
  } = useApp();
  const completed = tasks.filter((task) => task.status === "COMPLETED").length;

  return (
    <>
      <div className="welcome-row">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Good to see you, {user?.name?.split(" ")[0]} 👋</h1>
          <p className="muted">
            Here's what's happening with your projects today.
          </p>
        </div>
        <Link to="/projects" className="btn primary">
          ＋ New project
        </Link>
      </div>
      <div className="stats-grid">
        <Stat
          label="Total projects"
          value={projects.length}
          note="Across your workspace"
          icon="▣"
        />
        <Stat
          label="Total tasks"
          value={tasks.length}
          note={
            tasks.filter((task) => task.status === "TODO").length +
            " tasks to do"
          }
          icon="☷"
        />
        <Stat
          label="Completed tasks"
          value={completed}
          note={
            (tasks.length ? Math.round((completed / tasks.length) * 100) : 0) +
            "% completion rate"
          }
          icon="✓"
        />
        <Stat
          label="Team online"
          value={onlineUsers.length}
          note="Live connected members"
          icon="♙"
        />
      </div>
      <div className="dashboard-grid">
        <section className="section-card">
          <div className="section-heading">
            <div>
              <h2>Recent projects</h2>
              <p className="muted">Your team's active work</p>
            </div>
            <Link to="/projects">View all →</Link>
          </div>
          <div className="project-grid compact">
            {projects.slice(0, 2).map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
                count={
                  tasks.filter((task) => task.projectId === project._id).length
                }
                showActions={false}
              />
            ))}
            {projects.length === 0 && (
              <div className="empty-state">
                No projects yet. Create your first project.
              </div>
            )}
          </div>
        </section>
        <section className="section-card">
          <div className="section-heading">
            <div>
              <h2>Team activity</h2>
              <p className="muted">Latest updates</p>
            </div>
            <Link to="/activity">See all →</Link>
          </div>
          <div className="activity-list">
            {activities.slice(0, 5).map((activity) => (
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
              <div className="empty-state">No recent activity yet.</div>
            )}
          </div>
        </section>
      </div>
      <section className="section-card recent-tasks">
        <div className="section-heading">
          <div>
            <h2>Recent tasks</h2>
            <p className="muted">A quick look at tasks across projects</p>
          </div>
          <Link to="/tasks">Open board →</Link>
        </div>
        <div className="task-grid">
          {tasks.slice(0, 3).map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={() => {}}
              onDelete={deleteTask}
              onStatus={updateTask}
            />
          ))}
        </div>
        {tasks.length === 0 && (
          <div className="empty-state">
            No tasks found. Add a task to get started.
          </div>
        )}
      </section>
    </>
  );
}

function Stat({ label, value, note, icon }) {
  return (
    <div className="stat-card">
      <span className="stat-icon">{icon}</span>
      <span className="muted">{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}
