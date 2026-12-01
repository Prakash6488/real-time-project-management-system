import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useApp } from './context/AppContext'
import Auth from './pages/Auth'
import Register from './pages/Register'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import Tasks from './pages/Tasks'
import Activity from './pages/Activity'
import Team from './pages/Team'

function Protected({ children }) {
  const { user } = useApp()
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  const { user } = useApp()
  return <Routes>
    <Route path="/login" element={user ? <Navigate to="/" replace /> : <Auth />} />
    <Route path="/register" element={user ? <Navigate to="/" replace /> : <Register />} />
    <Route path="/" element={<Protected><Layout /></Protected>}>
      <Route index element={<Dashboard />} />
      <Route path="projects" element={<Projects />} />
      <Route path="projects/:id" element={<ProjectDetails />} />
      <Route path="tasks" element={<Tasks />} />
      <Route path="team" element={<Team />} />
      <Route path="activity" element={<Activity />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
}
