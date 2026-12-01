import React from 'react'
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
export default function Auth() {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState("");
  const { login, loading } = useApp();
  const nav = useNavigate();
  return (
    <div className="auth-page">
      <div className="auth-brand">
        <span className="brand-mark">T</span> TaskFlow
      </div>
      <div className="auth-card">
        <div className="auth-icon">↗</div>
        <h1>Welcome back</h1>
        <p className="muted">Sign in to continue to your workspace.</p>
        <form
          className="form-stack"
          onSubmit={async (e) => {
            e.preventDefault();
            if (await login(email, password)) nav("/");
          }}
        >
          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </label>
          <button className="btn primary full" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <p className="auth-foot">
          Don't have an account? <Link to="/register">Create account</Link>
        </p>
        <p className="demo-note">
          First time here? Create an account to start your workspace.
        </p>
      </div>
    </div>
  );
}
