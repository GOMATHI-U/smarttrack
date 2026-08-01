import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { classroomService } from '../../services/classroomService'
import type { Classroom } from '../../types/classroom'

const classroomSchema = z.object({
  classroomName: z.string().min(2),
  subject: z.string().min(2),
  description: z.string().min(4),
  academicYear: z.string().min(4),
  joinCode: z.string().min(3),
})

type ClassroomFormValues = z.infer<typeof classroomSchema>

export function ClassroomManagementPage() {
  const [classrooms, setClassrooms] = useState<Classroom[]>([])
  const [loading, setLoading] = useState(true)
  const { register, handleSubmit, reset } = useForm<ClassroomFormValues>({
    resolver: zodResolver(classroomSchema),
  })

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const data = await classroomService.listClassrooms()
      setClassrooms(data)
      setLoading(false)
    }

    void load()
  }, [])

  const onCreate = async (values: ClassroomFormValues) => {
    const created = await classroomService.createClassroom({
      teacherId: 'teacher-demo',
      classroomName: values.classroomName,
      subject: values.subject,
      description: values.description,
      academicYear: values.academicYear,
      joinCode: values.joinCode,
    })

    setClassrooms((current) => [created, ...current])
    reset()
  }

  const onDelete = async (classroomId: string) => {
    await classroomService.deleteClassroom(classroomId)
    setClassrooms((current) => current.filter((item) => item.id !== classroomId))
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold">Classroom management</h1>
        <p className="mt-2 text-slate-500">Create, edit, and manage classroom join codes and student rosters.</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <article className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Create classroom</h2>
          <form onSubmit={handleSubmit(onCreate)} className="mt-4 space-y-4">
            <input {...register('classroomName')} placeholder="Classroom name" className="w-full rounded-xl border px-3 py-2" />
            <input {...register('subject')} placeholder="Subject" className="w-full rounded-xl border px-3 py-2" />
            <textarea {...register('description')} placeholder="Description" className="w-full rounded-xl border px-3 py-2" />
            <input {...register('academicYear')} placeholder="Academic year" className="w-full rounded-xl border px-3 py-2" />
            <input {...register('joinCode')} placeholder="Join code" className="w-full rounded-xl border px-3 py-2" />
            <button type="submit" className="rounded-xl bg-indigo-600 px-4 py-3 text-white">Create classroom</button>
          </form>
        </article>

        <article className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Classrooms</h2>
          {loading ? (
            <p className="mt-4 text-slate-500">Loading classrooms...</p>
          ) : (
            <div className="mt-4 space-y-3">
              {classrooms.map((classroom) => (
                <div key={classroom.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">{classroom.classroomName}</h3>
                      <p className="text-sm text-slate-500">{classroom.subject} • {classroom.academicYear}</p>
                      <p className="mt-2 text-sm text-slate-600">Join code: {classroom.joinCode}</p>
                      <p className="mt-2 text-sm text-slate-600">Students in class: {classroom.students}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/teacher/classrooms/${classroom.id}`} className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">View roster</Link>
                      <button type="button" onClick={() => void onDelete(classroom.id)} className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
      </section>
    </div>
  )
}
