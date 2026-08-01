import { Link, Outlet } from 'react-router-dom'
import { GraduationCap, LayoutDashboard, LogOut, UserRound } from 'lucide-react'
import { useAuth } from '../contexts/auth-hooks'

export function AppLayout() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-semibold">
            <GraduationCap className="h-5 w-5 text-indigo-600" />
            ScholarFlow
          </Link>

          <nav className="flex items-center gap-4 text-sm text-slate-600">
            {user ? (
              <>
                {user.role === 'teacher' ? (
                  <>
                    <Link to="/teacher/classrooms" className="rounded-md px-3 py-2 hover:bg-slate-100">Classrooms</Link>
                    <Link to="/teacher/tasks" className="rounded-md px-3 py-2 hover:bg-slate-100">Tasks</Link>
                    <Link to="/teacher/evaluation" className="rounded-md px-3 py-2 hover:bg-slate-100">Evaluation</Link>
                  </>
                ) : (
                  <>
                    <Link to="/student/join-classroom" className="rounded-md px-3 py-2 hover:bg-slate-100">Join Classroom</Link>
                    <Link to="/student/dashboard" className="rounded-md px-3 py-2 hover:bg-slate-100">Dashboard</Link>
                  </>
                )}
                <span className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1">
                  <UserRound className="h-4 w-4" />
                  {user.fullName}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 hover:bg-slate-100"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-white">
                <LayoutDashboard className="h-4 w-4" />
                Login
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
