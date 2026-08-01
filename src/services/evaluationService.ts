import type { Submission } from '../types/submission'
import { readStore, writeStore } from './persistence'

export const evaluationService = {
  listSubmissions: async (): Promise<Submission[]> => {
    const store = readStore()
    return store.submissions ?? []
  },
  evaluateSubmission: async (payload: {
    submissionId: string
    marks: number
    feedback: string
    completionThreshold: number
  }): Promise<Submission> => {
    const store = readStore()
    const index = (store.submissions ?? []).findIndex(
      (submission) => submission.id === payload.submissionId,
    )

    if (index === -1) {
      throw new Error('Submission not found.')
    }

    const nextSubmission = {
      ...(store.submissions ?? [])[index],
      marks: payload.marks,
      feedback: payload.feedback,
      evaluatedAt: new Date().toISOString(),
    }

    store.submissions = [...(store.submissions ?? [])]
    store.submissions[index] = nextSubmission
    writeStore(store)

    return nextSubmission
  },
}
