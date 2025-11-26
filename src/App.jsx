import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { SchoolProvider } from './contexts/SchoolContext'
import { PaymentProvider } from './contexts/PaymentContext'
import { DashboardProvider } from './contexts/DashboardContext'
import Layout from './components/layout/PageLayout'
import LoginPage from './features/auth/pages/LoginPage'
import RegisterPage from './features/auth/pages/Register'
import DashboardPage from './features/dashboard/pages/DashboardPage'
import StudentsListPage from './features/students/pages/StudentsListPage'
import StudentDetailPage from './features/students/pages/StudentDetails'
import StudentForm from './features/students/components/StudentForm'
import GradeEntryPage from './features/grades/pages/GradeEntryPage'
import StatisticsPage from './features/statistics/StatisticsPage'
import BulletinsListPage from './features/bulletins/pages/BulletinsListPage'
import GenerateBulletinPage from './features/bulletins/pages/GenerateBulletinPage'
import ParentPortalPage from './features/parents/pages/ParentPortalPage'
import PaymentPage from './features/payments/pages/PaymentPage'
import SettingsPage from './features/settings/pages/SettingsPage'
import ProtectedRoute from './components/auth/ProtectedRoute'
import PendingApproval from './features/auth/pages/PendingApproval'
import RegistrationApproval from './features/auth/pages/RegistrationApproval'
import SchoolsPage from './features/school/pages/SchoolsPage'
import ClassesListPage from './features/class/pages/ClassesListPage'
import ClassDetails from './features/class/pages/ClassDetails'
import ClassForm from './features/class/components/ClassForm'
import PDFDocumentsPage from './features/pdf/pages/PDFDocumentsPage' // ← AJOUTER CET IMPORT

function App() {
  return (
    <AuthProvider>
      <SchoolProvider>
        <PaymentProvider>
          <DashboardProvider>
            <Routes>
              {/* Public routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/pending-approval" element={<PendingApproval />} />
              
              {/* Protected routes */}
              <Route path="/" element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }>
                {/* Main dashboard - works for all roles */}
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<DashboardPage />} />
                
                {/* Student Management */}
                <Route path="students" element={
                  <ProtectedRoute allowedRoles={['admin', 'director', 'teacher']}>
                    <StudentsListPage />
                  </ProtectedRoute>
                } />
                <Route path="students/create" element={
                  <ProtectedRoute allowedRoles={['admin', 'director', 'teacher']}>
                    <StudentForm />
                  </ProtectedRoute>
                } />
                <Route path="students/:id" element={<StudentDetailPage />} />
                <Route path="students/:id/edit" element={
                  <ProtectedRoute allowedRoles={['admin', 'director', 'teacher']}>
                    <StudentForm />
                  </ProtectedRoute>
                } />
                
                {/* Class Management */}
                <Route path="classes" element={
                  <ProtectedRoute allowedRoles={['admin', 'director', 'teacher']}>
                    <ClassesListPage />
                  </ProtectedRoute>
                } />
                <Route path="classes/create" element={
                  <ProtectedRoute allowedRoles={['admin', 'director']}>
                    <ClassForm />
                  </ProtectedRoute>
                } />
                <Route path="classes/:id" element={
                  <ProtectedRoute allowedRoles={['admin', 'director', 'teacher']}>
                    <ClassDetails />
                  </ProtectedRoute>
                } />
                <Route path="classes/:id/edit" element={
                  <ProtectedRoute allowedRoles={['admin', 'director']}>
                    <ClassForm />
                  </ProtectedRoute>
                } />
                
                {/* Grades Management */}
                <Route path="grades" element={
                  <ProtectedRoute allowedRoles={['admin', 'director', 'teacher']}>
                    <GradeEntryPage />
                  </ProtectedRoute>
                } />
                
                {/* Statistics */}
                <Route path="statistics" element={
                  <ProtectedRoute allowedRoles={['admin', 'director', 'teacher']}>
                    <StatisticsPage />
                  </ProtectedRoute>
                } />
                
                {/* Bulletins */}
                <Route path="bulletins" element={
                  <ProtectedRoute allowedRoles={['admin', 'director', 'teacher', 'student', 'parent']}>
                    <BulletinsListPage />
                  </ProtectedRoute>
                } />
                <Route path="bulletins/generate" element={
                  <ProtectedRoute allowedRoles={['admin', 'director', 'teacher']}>
                    <GenerateBulletinPage />
                  </ProtectedRoute>
                } />
                
                {/* PDF Documents - NOUVELLE ROUTE */}
                <Route path="pdf-documents" element={
                  <ProtectedRoute allowedRoles={['admin', 'director', 'teacher']}>
                    <PDFDocumentsPage />
                  </ProtectedRoute>
                } />
                
                {/* Parent Portal */}
                <Route path="parent" element={
                  <ProtectedRoute allowedRoles={['parent']}>
                    <ParentPortalPage />
                  </ProtectedRoute>
                } />
                
                {/* Payments */}
                <Route path="payments" element={
                  <ProtectedRoute allowedRoles={['admin', 'director', 'parent', 'student']}>
                    <PaymentPage />
                  </ProtectedRoute>
                } />
                
                {/* Settings */}
                <Route path="settings" element={<SettingsPage />} />
                
                {/* Schools Management */}
                <Route path="schools" element={
                  <ProtectedRoute allowedRoles={['admin', 'director']}>
                    <SchoolsPage />
                  </ProtectedRoute>
                } />
                
                {/* Admin routes */}
                <Route path="admin">
                  <Route path="registrations" element={
                    <ProtectedRoute allowedRoles={['director', 'admin']}>
                      <RegistrationApproval />
                    </ProtectedRoute>
                  } />
                </Route>

                {/* Legacy role-specific dashboard routes - redirect to main dashboard */}
                <Route path="director/dashboard" element={<Navigate to="/dashboard" replace />} />
                <Route path="teacher/dashboard" element={<Navigate to="/dashboard" replace />} />
                <Route path="student/dashboard" element={<Navigate to="/dashboard" replace />} />
                <Route path="parent/dashboard" element={<Navigate to="/dashboard" replace />} />
              </Route>
              
              {/* Fallback route */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </DashboardProvider>
        </PaymentProvider>
      </SchoolProvider>
    </AuthProvider>
  )
}

export default App