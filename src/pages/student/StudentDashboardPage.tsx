import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { classroomService } from '../../services/classroomService'
import { useAuth } from '../../contexts/auth-hooks'
import type { Classroom } from '../../types/classroom'

const upcomingTasks = [
  'Data Structures assignment due in 2 days',
  'Research paper milestone due Friday',
  'Prototype review scheduled for Monday',
]

export function StudentDashboardPage() {
  const { user } = useAuth()
  const [joinedClassrooms, setJoinedClassrooms] = useState<Classroom[]>([])

  useEffect(() => {
    const load = async () => {
      if (!user) {
        return
      }

      const classrooms = await classroomService.listJoinedClassrooms(user.id)
      setJoinedClassrooms(classrooms)
    }

    void load()
  }, [user])

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold">Student dashboard</h1>
        <p className="mt-2 text-slate-500">Track tasks, weekly schedules, workload, deadlines, and progress.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Completion percentage</p>
          <p className="mt-3 text-3xl font-semibold">78%</p>
        </article>
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Workload meter</p>
          <p className="mt-3 text-3xl font-semibold">Yellow</p>
        </article>
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Productivity score</p>
          <p className="mt-3 text-3xl font-semibold">86/100</p>
        </article>
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Upcoming deadlines</p>
          <p className="mt-3 text-3xl font-semibold">03</p>
        </article>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Joined classrooms</h2>
          <div className="mt-4 space-y-3">
            {joinedClassrooms.length === 0 ? (
              <p className="text-sm text-slate-500">Join a classroom to begin viewing assignments and submitting work.</p>
            ) : (
              joinedClassrooms.map((classroom) => (
                <div key={classroom.id} className="flex items-center justify-between rounded-2xl bg-slate-50 p-3">
                  <div>
                    <p className="font-medium text-slate-900">{classroom.classroomName}</p>
                    <p className="text-xs text-slate-500">{classroom.subject} • {classroom.students} students</p>
                  </div>
                  <Link to={`/student/classrooms/${classroom.id}`} className="rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white">
                    Open classroom
                  </Link>
                </div>
              ))
            )}
          </div>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Upcoming tasks</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {upcomingTasks.map((task) => (
              <li key={task}>• {task}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  )
}
