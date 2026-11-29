import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import LoadingSpinner from '@/components/common/LoadingSpinner'

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { isAuthenticated, user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingSpinner fullScreen label="Memverifikasi sesi..." />
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    const fallback = user?.role === 'admin' ? '/admin' : user?.role === 'company' ? '/dashboard' : '/'
    return <Navigate to={fallback} replace />
  }

  return children
}
