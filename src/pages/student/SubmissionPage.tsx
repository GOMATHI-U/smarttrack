import { useState } from 'react'
import { submissionService } from '../../services/submissionService'
import { useAuth } from '../../contexts/auth-hooks'

export function SubmissionPage() {
  const { user } = useAuth()
  const [taskId, setTaskId] = useState('task-1')
  const [githubLink, setGithubLink] = useState('https://github.com/example/project')
  const [uploadedFile, setUploadedFile] = useState('assignment.pdf')
  const [message, setMessage] = useState('')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!user) {
      setMessage('Please sign in to submit work.')
      return
    }

    const submission = await submissionService.createSubmission({
      studentId: user.id,
      taskId,
      githubLink,
      uploadedFile,
    })

    setMessage(`Submission saved successfully with id ${submission.id}.`)
  }

  return (
    <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-semibold">Submit assignment</h1>
      <p className="mt-2 text-slate-500">Upload a file or paste a GitHub repository link for your task submission.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block text-sm font-medium">
          Task ID
          <input value={taskId} onChange={(event) => setTaskId(event.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" />
        </label>

        <label className="block text-sm font-medium">
          GitHub link
          <input value={githubLink} onChange={(event) => setGithubLink(event.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" />
        </label>

        <label className="block text-sm font-medium">
          File name
          <input value={uploadedFile} onChange={(event) => setUploadedFile(event.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" />
        </label>

        <button type="submit" className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-white">Submit task</button>
      </form>

      {message ? <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p> : null}
    </div>
  )
}
