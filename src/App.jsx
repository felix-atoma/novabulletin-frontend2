import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { SchoolProvider } from './contexts/SchoolContext'
import { PaymentProvider } from './contexts/PaymentContext'
import Layout from './components/layout/PageLayout'
import LoginPage from './features/auth/pages/LoginPage'
import RegisterPage from './features/auth/pages/Register'
import DashboardPage from './features/dashboard/pages/DashboardPage'
import StudentsListPage from './features/students/pages/StudentsListPage'
import StudentDetailPage from './features/students/pages/StudentDetails'
import GradeEntryPage from './features/grades/pages/GradeEntryPage'
import StatisticsPage from './features/statistics/StatisticsPage'
import BulletinsListPage from './features/bulletins/pages/BulletinsListPage'
import GenerateBulletinPage from './features/bulletins/pages/GenerateBulletinPage'
import ParentPortalPage from './features/parents/pages/ParentPortalPage'
import PaymentPage from './features/payments/pages/PaymentPage'
import SettingsPage from './features/settings/pages/SettingsPage'
import ProtectedRoute from './components/auth/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <SchoolProvider>
        <PaymentProvider>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} /> {/* Add this route */}
            
            {/* Protected routes */}
            <Route path="/" element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }>
              <Route index element={<DashboardPage />} />
              <Route path="students" element={<StudentsListPage />} />
              <Route path="students/:id" element={<StudentDetailPage />} />
              <Route path="grades" element={<GradeEntryPage />} />
              <Route path="statistics" element={<StatisticsPage />} />
              <Route path="bulletins" element={<BulletinsListPage />} />
              <Route path="bulletins/generate" element={<GenerateBulletinPage />} />
              <Route path="parent" element={<ParentPortalPage />} />
              <Route path="payments" element={<PaymentPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>
            
            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PaymentProvider>
      </SchoolProvider>
    </AuthProvider>
  )
}

export default App