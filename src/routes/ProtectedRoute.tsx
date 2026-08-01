import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/auth-hooks'
import type { AppRole } from '../types'

interface ProtectedRouteProps {
  allowedRole: AppRole
}

export function ProtectedRoute({ allowedRole }: ProtectedRouteProps) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (user.role !== allowedRole) {
    return <Navigate to={user.role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard'} replace />
  }

  return <Outlet />
}
