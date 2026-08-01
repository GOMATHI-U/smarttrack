import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/auth-hooks'

export function LoginPage() {
  const navigate = useNavigate()
  const { login, user } = useAuth()
  const [email, setEmail] = useState('teacher@scholarflow.dev')
  const [role, setRole] = useState<'teacher' | 'student'>('teacher')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    login(email, role)
    navigate(role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard')
  }

  if (user) {
    return (
      <div className="rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold">You are already signed in</h1>
        <p className="mt-2 text-slate-600">Use the role-specific dashboard from the navigation above.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 to-sky-500 p-8 text-white shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-100">ScholarFlow</p>
        <h1 className="mt-4 text-4xl font-semibold">Smart academic task scheduling</h1>
        <p className="mt-3 max-w-md text-sm text-indigo-50">
          Analyze workloads before assigning tasks, keep classrooms organized, and help students stay productive.
        </p>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold">Welcome back</h2>
        <p className="mt-2 text-slate-500">Login with your role to continue.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium">
            Email
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
            />
          </label>

          <label className="block text-sm font-medium">
            Role
            <select
              value={role}
              onChange={(event) => setRole(event.target.value as 'teacher' | 'student')}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
            >
              <option value="teacher">Teacher</option>
              <option value="student">Student</option>
            </select>
          </label>

          <button type="submit" className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-medium text-white">
            Login
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-500">
          New here? <Link to="/signup" className="font-semibold text-indigo-600">Create an account</Link>
        </p>
      </section>
    </div>
  )
}
