import { useEffect, useState } from 'react'
import { classroomService } from '../../services/classroomService'
import { taskService } from '../../services/taskService'
import type { Classroom } from '../../types/classroom'
import type { Task } from '../../types/task'

export function TeacherDashboardPage() {
  const [classrooms, setClassrooms] = useState<Classroom[]>([])
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    const load = async () => {
      const [classroomData, taskData] = await Promise.all([
        classroomService.listClassrooms(),
        taskService.listTasks(),
      ])

      setClassrooms(classroomData)
      setTasks(taskData)
    }

    void load()
  }, [])

  const totalStudents = classrooms.reduce((sum, classroom) => sum + classroom.students, 0)
  const overloadedStudents = classrooms.filter((classroom) => classroom.students >= 5).length

  const stats = [
    { label: 'Total Classrooms', value: String(classrooms.length), tone: 'blue' },
    { label: 'Total Students', value: String(totalStudents), tone: 'green' },
    { label: 'Pending Evaluations', value: '0', tone: 'amber' },
    { label: 'Tasks Assigned', value: String(tasks.length), tone: 'red' },
  ]

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold">Teacher dashboard</h1>
        <p className="mt-2 text-slate-500">
          Overview of classrooms, assignments, evaluations, and overloaded students.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <article key={stat.label} className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">{stat.value}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Recent activity</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li>• {classrooms.length} classrooms are currently stored in the workspace data.</li>
            <li>• {overloadedStudents} classroom cohorts are above the warning threshold for student load.</li>
            <li>• {tasks.length} tasks are currently assigned and persisted.</li>
          </ul>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Smart workload analyzer</h2>
          <p className="mt-3 text-sm text-slate-600">
            The publish task flow will recommend reduced daily effort or extended deadlines when a task pushes a student above their available hours.
          </p>
        </article>
      </section>
    </div>
  )
}
