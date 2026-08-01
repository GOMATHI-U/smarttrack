import { useEffect, useState } from 'react'
import { taskService } from '../../services/taskService'
import type { Task } from '../../types/task'

export function TaskBoardPage() {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    const load = async () => {
      const data = await taskService.listTasks()
      setTasks(data)
    }

    void load()
  }, [])

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold">Task board</h1>
        <p className="mt-2 text-slate-500">View assigned tasks, deadlines, and expected effort.</p>
      </section>

      <section className="grid gap-4">
        {tasks.map((task) => (
          <article key={task.id} className="rounded-3xl bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">{task.title}</h2>
                <p className="text-sm text-slate-500">{task.category} • Deadline: {task.deadline}</p>
              </div>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700">{task.dailyHours} hrs/day</span>
            </div>

            <p className="mt-3 text-sm text-slate-600">{task.description}</p>
            <div className="mt-4 grid gap-3 md:grid-cols-3 text-sm">
              <div className="rounded-2xl bg-slate-50 p-3">Estimated: {task.estimatedHours} hrs</div>
              <div className="rounded-2xl bg-slate-50 p-3">Max marks: {task.maxMarks}</div>
              <div className="rounded-2xl bg-slate-50 p-3">Threshold: {task.completionThreshold}</div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
