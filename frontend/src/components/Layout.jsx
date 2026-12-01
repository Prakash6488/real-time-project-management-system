import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
const links = [
  ["/", "▦", "Overview"],
  ["/projects", "▣", "Projects"],
  ["/tasks", "☷", "My Tasks"],
  ["/team", "♙", "Team"],
  ["/activity", "◷", "Activity"],
];
export default function Layout() {
  const { user, logout, notice, setNotice } = useApp();
  const navigate = useNavigate();
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">T</span>
          <span>TaskFlow</span>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>
          {links.map(([to, icon, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <span>{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <b>Need a hand?</b>
            <p>Check out our quick guide to get started.</p>
            <button
              className="outline-btn"
              onClick={() =>
                setNotice(
                  "Create projects, add tasks and invite your team from the workspace.",
                )
              }
            >
              View guide
            </button>
          </div>
          <button
            className="nav-link logout-link"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            <span>↪</span>Log out
          </button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="mobile-brand">TaskFlow</div>
          <div className="topbar-right">
            <span className="live-dot"></span>
            <span className="muted small">Workspace</span>
            <div className="avatar">{user?.avatar || "U"}</div>
            <div>
              <b>{user?.name}</b>
              <div className="muted tiny">{user?.email}</div>
            </div>
          </div>
        </header>
        {notice && (
          <div className="toast" onClick={() => setNotice("")}>
            {notice}
            <button>×</button>
          </div>
        )}
        <div className="page-wrap">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
