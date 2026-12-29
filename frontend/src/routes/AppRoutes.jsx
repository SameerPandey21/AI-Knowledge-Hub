import { Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from '../layouts/DashboardLayout'
import BusinessChat from '../pages/BusinessChat'
import Documents from '../pages/dashboard/Documents'
import Settings from '../pages/dashboard/Settings'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import UniversalChat from '../pages/UniversalChat'
import ProtectedRoute from './ProtectedRoute'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/chat" element={<UniversalChat />} />
      <Route path="/chat/:businessSlug" element={<BusinessChat />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard/documents" replace />} />
        <Route path="documents" element={<Documents />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
