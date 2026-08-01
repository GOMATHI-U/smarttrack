import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../contexts/AuthContext'
import { AppLayout } from '../layouts/AppLayout'
import { LoginPage } from '../pages/auth/LoginPage'
import { SignupPage } from '../pages/auth/SignupPage'
import { TeacherDashboardPage } from '../pages/teacher/TeacherDashboardPage'
import { ClassroomManagementPage } from '../pages/teacher/ClassroomManagementPage'
import { ClassroomDetailPage } from '../pages/teacher/ClassroomDetailPage'
import { TaskManagementPage } from '../pages/teacher/TaskManagementPage'
import { EvaluationPage } from '../pages/teacher/EvaluationPage'
import { StudentDashboardPage } from '../pages/student/StudentDashboardPage'
import { JoinClassroomPage } from '../pages/student/JoinClassroomPage'
import { StudentClassroomDetailPage } from '../pages/student/StudentClassroomDetailPage'
import { ProtectedRoute } from './ProtectedRoute'

export function AppRoutes() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          <Route element={<ProtectedRoute allowedRole="teacher" />}>
            <Route path="/teacher/dashboard" element={<TeacherDashboardPage />} />
            <Route path="/teacher/classrooms" element={<ClassroomManagementPage />} />
            <Route path="/teacher/classrooms/:classroomId" element={<ClassroomDetailPage />} />
            <Route path="/teacher/tasks" element={<TaskManagementPage />} />
            <Route path="/teacher/evaluation" element={<EvaluationPage />} />
          </Route>

          <Route element={<ProtectedRoute allowedRole="student" />}>
            <Route path="/student/dashboard" element={<StudentDashboardPage />} />
            <Route path="/student/join-classroom" element={<JoinClassroomPage />} />
            <Route path="/student/classrooms/:classroomId" element={<StudentClassroomDetailPage />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  )
}
