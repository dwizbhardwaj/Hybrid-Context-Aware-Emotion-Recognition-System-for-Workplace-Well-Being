import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Login } from './pages/login/login'
import { Signup } from './pages/signup/signup'
import { Dashboard } from './pages/dashboard/dashboard'
import { CreateAdmin } from './pages/admin/admin'
import { AdminDashboard } from './pages/adminDashboard/adminDashboard'
import { EmployeeSchedule } from './pages/employeeSchedule/EmployeeSchedule'
import EmotionTool from './pages/tools/EmotionTool'
function App() {

  return (
    <div>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={ <Login/> } />
        <Route path="/register" element={ <Signup/> } />
        <Route path="/dashboard" element={ <Dashboard/> } />
        <Route
          path="/admin/companies/:companyId/register"
          element={<CreateAdmin />}
        />
        <Route
          path="/admin/companies/:companyId/create"
          element={<AdminDashboard />}
        />
        <Route
          path="/admin/companies/:companyId/schedule"
          element={<EmployeeSchedule />}
        />
        <Route path="/tools/emotion" element={<EmotionTool />} />
      </Routes>
    </div>
  )
}

export default App
