import { useEffect, useState } from 'react'
import { evaluationService } from '../../services/evaluationService'
import { submissionService } from '../../services/submissionService'
import type { Submission } from '../../types/submission'

export function EvaluationPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [feedbackMap, setFeedbackMap] = useState<Record<string, string>>({})
  const [marksMap, setMarksMap] = useState<Record<string, number>>({})

  useEffect(() => {
    const load = async () => {
      const data = await submissionService.listSubmissions()
      setSubmissions(data)
    }

    void load()
  }, [])

  const handleEvaluate = async (submission: Submission) => {
    const feedback = feedbackMap[submission.id] ?? ''
    const marks = marksMap[submission.id] ?? 0

    const evaluated = await evaluationService.evaluateSubmission({
      submissionId: submission.id,
      marks,
      feedback,
      completionThreshold: 12,
    })

    setSubmissions((current) =>
      current.map((item) => (item.id === evaluated.id ? evaluated : item)),
    )
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold">Evaluation</h1>
        <p className="mt-2 text-slate-500">Review student submissions, assign marks, and provide feedback.</p>
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Submission queue</h2>
        <div className="mt-4 space-y-4">
          {submissions.map((submission) => (
            <div key={submission.id} className="rounded-2xl border border-slate-200 p-4">
              <p className="font-semibold">{submission.id}</p>
              <p className="text-sm text-slate-500">Task: {submission.taskId} • Student: {submission.studentId}</p>
              <p className="mt-2 text-sm text-slate-600">GitHub: {submission.githubLink ?? 'No URL shared'}</p>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <input
                  type="number"
                  placeholder="Marks"
                  value={marksMap[submission.id] ?? ''}
                  onChange={(event) =>
                    setMarksMap((current) => ({
                      ...current,
                      [submission.id]: Number(event.target.value),
                    }))
                  }
                  className="w-full rounded-xl border px-3 py-2"
                />
                <textarea
                  placeholder="Feedback"
                  value={feedbackMap[submission.id] ?? ''}
                  onChange={(event) =>
                    setFeedbackMap((current) => ({
                      ...current,
                      [submission.id]: event.target.value,
                    }))
                  }
                  className="w-full rounded-xl border px-3 py-2"
                />
              </div>

              <button
                type="button"
                onClick={() => void handleEvaluate(submission)}
                className="mt-3 rounded-xl bg-indigo-600 px-4 py-2 text-white"
              >
                Save evaluation
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
