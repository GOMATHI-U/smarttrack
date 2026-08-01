import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/auth-hooks'

export function SignupPage() {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const [name, setName] = useState('Scholar Student')
  const [email, setEmail] = useState('student@scholarflow.dev')
  const [role, setRole] = useState<'teacher' | 'student'>('student')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    signup(name, email, role)
    navigate(role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard')
  }

  return (
    <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-semibold">Create your ScholarFlow account</h1>
      <p className="mt-2 text-slate-500">Choose your role and begin managing academic work with workload intelligence.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block text-sm font-medium">
          Full name
          <input value={name} onChange={(event) => setName(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500" />
        </label>

        <label className="block text-sm font-medium">
          Email
          <input value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500" />
        </label>

        <label className="block text-sm font-medium">
          I am a
          <select value={role} onChange={(event) => setRole(event.target.value as 'teacher' | 'student')} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500">
            <option value="teacher">Teacher</option>
            <option value="student">Student</option>
          </select>
        </label>

        <button type="submit" className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-medium text-white">Sign up</button>
      </form>

      <p className="mt-4 text-sm text-slate-500">
        Already have an account? <Link to="/login" className="font-semibold text-indigo-600">Login</Link>
      </p>
    </div>
  )
}
