import type { Submission } from '../types/submission'
import { readStore, writeStore } from './persistence'

export const submissionService = {
  listSubmissions: async (): Promise<Submission[]> => {
    const store = readStore()
    return store.submissions ?? []
  },
  createSubmission: async (payload: Omit<Submission, 'id' | 'submittedAt'>): Promise<Submission> => {
    const store = readStore()
    const createdSubmission: Submission = {
      ...payload,
      id: `submission-${(store.submissions ?? []).length + 1}`,
      submittedAt: new Date().toISOString(),
    }

    store.submissions = [...(store.submissions ?? []), createdSubmission]
    writeStore(store)
    return createdSubmission
  },
}
