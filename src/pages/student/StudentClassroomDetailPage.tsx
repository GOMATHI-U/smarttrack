import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { classroomService } from '../../services/classroomService'
import { submissionService } from '../../services/submissionService'
import { taskService } from '../../services/taskService'
import { useAuth } from '../../contexts/auth-hooks'
import type { Classroom, ClassroomMember } from '../../types/classroom'
import type { Task } from '../../types/task'

export function StudentClassroomDetailPage() {
  const { classroomId } = useParams()
  const { user } = useAuth()
  const [classroom, setClassroom] = useState<Classroom | null>(null)
  const [members, setMembers] = useState<ClassroomMember[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [selectedTaskId, setSelectedTaskId] = useState('')
  const [githubLink, setGithubLink] = useState('https://github.com/example/project')
  const [uploadedFile, setUploadedFile] = useState('assignment.pdf')
  const [message, setMessage] = useState('')

  const selectedTask = useMemo(
    () => tasks.find((task) => task.id === selectedTaskId) ?? null,
    [selectedTaskId, tasks],
  )

  useEffect(() => {
    const load = async () => {
      if (!classroomId) {
        return
      }

      const [nextClassroom, nextMembers, nextTasks] = await Promise.all([
        classroomService.getClassroom(classroomId),
        classroomService.listMembers(classroomId),
        taskService.getTaskByClassroom(classroomId),
      ])

      setClassroom(nextClassroom ?? null)
      setMembers(nextMembers)
      setTasks(nextTasks)
      if (nextTasks[0]) {
        setSelectedTaskId(nextTasks[0].id)
      }
    }

    void load()
  }, [classroomId])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!user) {
      setMessage('Please sign in to submit work.')
      return
    }

    if (!selectedTaskId) {
      setMessage('Please select a task first.')
      return
    }

    const submission = await submissionService.createSubmission({
      studentId: user.id,
      taskId: selectedTaskId,
      githubLink,
      uploadedFile,
    })

    setMessage(`Submission saved successfully with id ${submission.id}.`)
  }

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
          <h2 className="text-xl font-semibold">Classroom info</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <p>Subject: {classroom.subject}</p>
            <p>Academic year: {classroom.academicYear}</p>
            <p>Join code: {classroom.joinCode}</p>
            <p>Students: {classroom.students}</p>
          </div>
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

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Tasks in this classroom</h2>
          <div className="mt-4 space-y-4">
            {tasks.map((task) => (
              <div key={task.id} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">{task.title}</h3>
                    <p className="text-sm text-slate-500">{task.category} • Deadline: {task.deadline}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTaskId(task.id)}
                    className="rounded-xl bg-indigo-600 px-3 py-2 text-sm text-white"
                  >
                    View & submit
                  </button>
                </div>
                <p className="mt-3 text-sm text-slate-600">{task.description}</p>
                <div className="mt-3 grid gap-2 md:grid-cols-3 text-xs text-slate-600">
                  <div className="rounded-xl bg-slate-50 p-2">Estimated: {task.estimatedHours} hrs</div>
                  <div className="rounded-xl bg-slate-50 p-2">Max marks: {task.maxMarks}</div>
                  <div className="rounded-xl bg-slate-50 p-2">Threshold: {task.completionThreshold}</div>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Submit this task</h2>
          {selectedTask ? (
            <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              <p className="font-medium text-slate-900">Selected task: {selectedTask.title}</p>
              <p className="mt-1">Deadline: {selectedTask.deadline}</p>
              <p className="mt-1">Max marks: {selectedTask.maxMarks}</p>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <label className="block text-sm font-medium">
              Task ID
              <input
                value={selectedTaskId}
                onChange={(event) => setSelectedTaskId(event.target.value)}
                className="mt-1 w-full rounded-xl border px-3 py-2"
              />
            </label>

            <label className="block text-sm font-medium">
              GitHub link
              <input
                value={githubLink}
                onChange={(event) => setGithubLink(event.target.value)}
                className="mt-1 w-full rounded-xl border px-3 py-2"
              />
            </label>

            <label className="block text-sm font-medium">
              File name
              <input
                value={uploadedFile}
                onChange={(event) => setUploadedFile(event.target.value)}
                className="mt-1 w-full rounded-xl border px-3 py-2"
              />
            </label>

            <button type="submit" className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-white">
              Submit task
            </button>
          </form>

          {message ? <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p> : null}
        </article>
      </section>
    </div>
  )
}
