import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from '@/components/common/Navbar'
import Footer from '@/components/common/Footer'
import ProtectedRoute from '@/components/common/ProtectedRoute'

// Public Pages (Wira)
import HomePage from '@/pages/public/HomePage'
import JobsPage from '@/pages/public/JobsPage'
import JobDetailPage from '@/pages/public/JobDetailPage'
import CompanyDetailPage from '@/pages/public/CompanyDetailPage'

// Auth & Applicant Pages (Dewanti)
import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import MyApplicationsPage from '@/pages/applicant/MyApplicationsPage'
import SavedJobsPage from '@/pages/applicant/SavedJobsPage'

// Company / HR Pages (Nabila)
import DashboardLayout from '@/pages/company/DashboardLayout'
import DashboardOverview from '@/pages/company/DashboardOverview'
import CompanyProfilePage from '@/pages/company/CompanyProfilePage'
import ManageJobsPage from '@/pages/company/ManageJobsPage'
import JobApplicantsPage from '@/pages/company/JobApplicantsPage'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public */}
          <Route path="/" element={<HomePage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:slug" element={<JobDetailPage />} />
          <Route path="/companies/:slug" element={<CompanyDetailPage />} />

          {/* Auth */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Applicant Protected */}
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

          {/* Company / HR Protected */}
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

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
