export interface Submission {
  id: string
  studentId: string
  taskId: string
  githubLink?: string
  uploadedFile?: string
  submittedAt: string
  marks?: number
  feedback?: string
  evaluatedAt?: string
}
