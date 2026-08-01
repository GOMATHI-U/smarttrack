import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { classroomService } from '../../services/classroomService'
import type { Classroom, ClassroomMember } from '../../types/classroom'

export function ClassroomDetailPage() {
  const { classroomId } = useParams()
  const [classroom, setClassroom] = useState<Classroom | null>(null)
  const [members, setMembers] = useState<ClassroomMember[]>([])

  useEffect(() => {
    const load = async () => {
      if (!classroomId) {
        return
      }

      const selected = await classroomService.getClassroom(classroomId)
      const nextMembers = await classroomService.listMembers(classroomId)
      setClassroom(selected ?? null)
      setMembers(nextMembers)
    }

    void load()
  }, [classroomId])

  if (!classroom) {
    return <div className="rounded-3xl bg-white p-6 shadow-sm">Loading classroom details...</div>
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold">{classroom.classroomName}</h1>
        <p className="mt-2 text-slate-500">{classroom.description}</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Join code</h2>
          <p className="mt-3 rounded-xl bg-slate-100 px-3 py-4 text-lg font-semibold">{classroom.joinCode}</p>
        </article>

        <article className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Student roster</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {members.map((member) => (
              <li key={member.id}>• {member.studentName}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  )
}
