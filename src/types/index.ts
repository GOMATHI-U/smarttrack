export type AppRole = 'teacher' | 'student'

export interface AuthUser {
  id: string
  fullName: string
  email: string
  role: AppRole
}

export interface ClassroomSummary {
  id: string
  name: string
  subject: string
  joinCode: string
  students: number
}

export interface DashboardStat {
  label: string
  value: string
  tone: 'green' | 'amber' | 'red' | 'blue'
}
