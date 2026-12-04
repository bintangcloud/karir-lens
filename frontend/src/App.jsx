import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from '@/components/common/Navbar'
import Footer from '@/components/common/Footer'
import ProtectedRoute from '@/components/common/ProtectedRoute'

import HomePage from '@/pages/public/HomePage'
import JobsPage from '@/pages/public/JobsPage'
import JobDetailPage from '@/pages/public/JobDetailPage'
import CompanyDetailPage from '@/pages/public/CompanyDetailPage'

import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import CvCheckerPage from '@/pages/applicant/CvCheckerPage'
import MyApplicationsPage from '@/pages/applicant/MyApplicationsPage'
import SavedJobsPage from '@/pages/applicant/SavedJobsPage'
import ApplicantProfilePage from '@/pages/applicant/ApplicantProfilePage'

import DashboardLayout from '@/pages/company/DashboardLayout'
import DashboardOverview from '@/pages/company/DashboardOverview'
import CompanyProfilePage from '@/pages/company/CompanyProfilePage'
import ManageJobsPage from '@/pages/company/ManageJobsPage'
import JobApplicantsPage from '@/pages/company/JobApplicantsPage'
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage'

export default function App() {
  const { pathname } = useLocation()
  const hideChrome = pathname === '/login' || pathname === '/register'

  return (
    <div className="flex min-h-screen flex-col bg-off-white text-slate-800">
      {!hideChrome && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:slug" element={<JobDetailPage />} />
          <Route path="/companies/:slug" element={<CompanyDetailPage />} />
          <Route path="/cv-checker" element={<CvCheckerPage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/my-applications"
            element={
              <ProtectedRoute allowedRoles={['applicant']}>
                <MyApplicationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/saved-jobs"
            element={
              <ProtectedRoute allowedRoles={['applicant']}>
                <SavedJobsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute allowedRoles={['applicant']}>
                <ApplicantProfilePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={['company']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardOverview />} />
            <Route path="profile" element={<CompanyProfilePage />} />
            <Route path="jobs" element={<ManageJobsPage />} />
            <Route path="jobs/:id/applicants" element={<JobApplicantsPage />} />
          </Route>

          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!hideChrome && <Footer />}
    </div>
  )
}
