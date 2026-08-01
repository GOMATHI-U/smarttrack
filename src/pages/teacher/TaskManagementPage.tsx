import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { classroomService } from '../../services/classroomService'
import { taskService } from '../../services/taskService'
import type { Classroom } from '../../types/classroom'
import type { Task } from '../../types/task'

const taskSchema = z.object({
  classroomId: z.string().min(1),
  title: z.string().min(3),
  description: z.string().min(5),
  category: z.string().min(2),
  estimatedHours: z.coerce.number().min(1),
  dailyHours: z.coerce.number().min(0.5),
  startDate: z.string().min(1),
  deadline: z.string().min(1),
  maxMarks: z.coerce.number().min(1),
  completionThreshold: z.coerce.number().min(1),
})

type TaskFormValues = z.input<typeof taskSchema>

export function TaskManagementPage() {
  const [classrooms, setClassrooms] = useState<Classroom[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const { register, handleSubmit, reset } = useForm<TaskFormValues>()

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

  const onCreateTask = async (values: TaskFormValues) => {
    const parsedValues = taskSchema.parse(values)
    const createdTask = await taskService.createTask({
      classroomId: parsedValues.classroomId,
      teacherId: 'teacher-demo',
      title: parsedValues.title,
      description: parsedValues.description,
      category: parsedValues.category,
      estimatedHours: parsedValues.estimatedHours,
      dailyHours: parsedValues.dailyHours,
      startDate: parsedValues.startDate,
      deadline: parsedValues.deadline,
      maxMarks: parsedValues.maxMarks,
      completionThreshold: parsedValues.completionThreshold,
    })

    setTasks((current) => [createdTask, ...current])
    reset()
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold">Task management</h1>
        <p className="mt-2 text-slate-500">Create classroom tasks, define workload expectations, and publish assignments for students.</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <article className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Create task</h2>
          <form onSubmit={handleSubmit(onCreateTask)} className="mt-4 space-y-4">
            <select {...register('classroomId')} className="w-full rounded-xl border px-3 py-2">
              <option value="">Select classroom</option>
              {classrooms.map((classroom) => (
                <option key={classroom.id} value={classroom.id}>
                  {classroom.classroomName}
                </option>
              ))}
            </select>

            <input {...register('title')} placeholder="Task title" className="w-full rounded-xl border px-3 py-2" />
            <textarea {...register('description')} placeholder="Description" className="w-full rounded-xl border px-3 py-2" />
            <input {...register('category')} placeholder="Category" className="w-full rounded-xl border px-3 py-2" />
            <div className="grid gap-4 md:grid-cols-2">
              <input {...register('estimatedHours')} type="number" placeholder="Estimated hours" className="w-full rounded-xl border px-3 py-2" />
              <input {...register('dailyHours')} type="number" step="0.5" placeholder="Daily hours" className="w-full rounded-xl border px-3 py-2" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <input {...register('startDate')} type="date" className="w-full rounded-xl border px-3 py-2" />
              <input {...register('deadline')} type="date" className="w-full rounded-xl border px-3 py-2" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <input {...register('maxMarks')} type="number" placeholder="Maximum marks" className="w-full rounded-xl border px-3 py-2" />
              <input {...register('completionThreshold')} type="number" placeholder="Completion threshold" className="w-full rounded-xl border px-3 py-2" />
            </div>
            <button type="submit" className="rounded-xl bg-indigo-600 px-4 py-3 text-white">Publish task</button>
          </form>
        </article>

        <article className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Assigned tasks</h2>
          <div className="mt-4 space-y-3">
            {tasks.map((task) => (
              <div key={task.id} className="rounded-2xl border border-slate-200 p-4">
                <h3 className="font-semibold">{task.title}</h3>
                <p className="text-sm text-slate-500">{task.category} • {task.deadline}</p>
                <p className="mt-2 text-sm text-slate-600">Estimated hours: {task.estimatedHours} • Daily hours: {task.dailyHours}</p>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  )
}
