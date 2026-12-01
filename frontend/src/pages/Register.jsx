import React from 'react'
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { register, loading } = useApp();
  const nav = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <div className="auth-page">
      <div className="auth-brand">
        <span className="brand-mark">T</span> TaskFlow
      </div>
      <div className="auth-card">
        <div className="auth-icon">✦</div>
        <h1>Create your account</h1>
        <p className="muted">Start managing projects with your team.</p>
        <form
          className="form-stack"
          onSubmit={async (e) => {
            e.preventDefault();
            if (await register(form.name, form.email, form.password)) nav("/");
          }}
        >
          <label>
            Full name
            <input
              name="name"
              value={form.name}
              onChange={change}
              required
              placeholder="Your name"
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={change}
              required
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              minLength="6"
              value={form.password}
              onChange={change}
              required
              placeholder="At least 6 characters"
            />
          </label>
          <button className="btn primary full" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>
        <p className="auth-foot">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
