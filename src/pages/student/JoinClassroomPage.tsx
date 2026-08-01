import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { classroomService } from '../../services/classroomService'
import { useAuth } from '../../contexts/auth-hooks'

export function JoinClassroomPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [joinCode, setJoinCode] = useState('MATH-2026')
  const [statusMessage, setStatusMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const handleJoinClassroom = async () => {
    if (!user) {
      setErrorMessage('Please sign in before joining a classroom.')
      return
    }

    try {
      const classroom = await classroomService.joinClassroom({
        joinCode,
        studentId: user.id,
        studentName: user.fullName,
      })

      setStatusMessage(`You joined ${classroom.classroomName} successfully.`)
      setErrorMessage('')
      navigate(`/student/classrooms/${classroom.id}`)
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to join the classroom right now.',
      )
      setStatusMessage('')
    }
  }

  return (
    <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-semibold">Join a classroom</h1>
      <p className="mt-2 text-slate-500">Use the teacher-provided join code to become a member of the classroom.</p>

      <div className="mt-6 space-y-4">
        <label className="block text-sm font-medium">
          Join code
          <input
            value={joinCode}
            onChange={(event) => setJoinCode(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2"
          />
        </label>

        <button type="button" onClick={() => void handleJoinClassroom()} className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-white">
          Join classroom
        </button>

        {statusMessage ? <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{statusMessage}</p> : null}
        {errorMessage ? <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{errorMessage}</p> : null}
      </div>
    </div>
  )
}
