import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import WorkflowBuilder from './pages/WorkflowBuilder'
import APIManagement from './pages/APIManagement'
import Billing from './pages/Billing'

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/workflows" element={<WorkflowBuilder />} />
        <Route path="/api" element={<APIManagement />} />
        <Route path="/billing" element={<Billing />} />
      </Routes>
    </AppShell>
  )
}

export default App