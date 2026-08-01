export interface Task {
  id: string
  classroomId: string
  teacherId: string
  title: string
  description: string
  category: string
  estimatedHours: number
  dailyHours: number
  startDate: string
  deadline: string
  maxMarks: number
  completionThreshold: number
  createdAt: string
}

export interface TaskProgress {
  id: string
  taskId: string
  studentId: string
  progressPercentage: number
  status: 'Not Started' | 'In Progress' | 'Submitted' | 'Evaluated' | 'Completed' | 'Needs Improvement'
}
