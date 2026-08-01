import type { Classroom } from '../types/classroom'
import type { Submission } from '../types/submission'
import type { Task } from '../types/task'

interface StoreShape {
  classrooms: Classroom[]
  members: Array<{
    id: string
    classroomId: string
    studentId: string
    studentName: string
  }>
  tasks: Task[]
  submissions: Submission[]
}

const STORAGE_KEY = 'scholarflow-store'

const seedStore: StoreShape = {
  classrooms: [
    {
      id: 'class-1',
      teacherId: 'teacher-demo',
      classroomName: 'Applied Mathematics',
      subject: 'Math',
      description: 'Collaborative problem solving and deadline tracking.',
      academicYear: '2026-27',
      joinCode: 'MATH-2026',
      students: 0,
    },
    {
      id: 'class-2',
      teacherId: 'teacher-demo',
      classroomName: 'Web Systems Lab',
      subject: 'Computer Science',
      description: 'Frontend architecture and project delivery.',
      academicYear: '2026-27',
      joinCode: 'WEB-2026',
      students: 0,
    },
  ],
  members: [
    { id: 'member-1', classroomId: 'class-1', studentId: 'student-1', studentName: 'Aarav Nair' },
    { id: 'member-2', classroomId: 'class-1', studentId: 'student-2', studentName: 'Meera Joshi' },
    { id: 'member-3', classroomId: 'class-2', studentId: 'student-3', studentName: 'Karthik Menon' },
  ],
  tasks: [
    {
      id: 'task-1',
      classroomId: 'class-1',
      teacherId: 'teacher-demo',
      title: 'Linear Algebra Practice Set',
      description: 'Solve 10 application problems and submit a pdf summary.',
      category: 'Homework',
      estimatedHours: 6,
      dailyHours: 1.5,
      startDate: '2026-07-15',
      deadline: '2026-07-22',
      maxMarks: 20,
      completionThreshold: 12,
      createdAt: '2026-07-15',
    },
    {
      id: 'task-2',
      classroomId: 'class-2',
      teacherId: 'teacher-demo',
      title: 'Portfolio Landing Page',
      description: 'Build a responsive landing page using React and Tailwind.',
      category: 'Project',
      estimatedHours: 8,
      dailyHours: 2,
      startDate: '2026-07-16',
      deadline: '2026-07-28',
      maxMarks: 25,
      completionThreshold: 15,
      createdAt: '2026-07-16',
    },
  ],
  submissions: [],
}

const hydrateStore = (): StoreShape => {
  if (typeof window === 'undefined') {
    return seedStore
  }

  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedStore))
    return seedStore
  }

  try {
    const parsed = JSON.parse(raw) as StoreShape
    return {
      classrooms: parsed.classrooms ?? seedStore.classrooms,
      members: parsed.members ?? seedStore.members,
      tasks: parsed.tasks ?? seedStore.tasks,
      submissions: parsed.submissions ?? seedStore.submissions,
    }
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedStore))
    return seedStore
  }
}

export function readStore(): StoreShape {
  return hydrateStore()
}

export function writeStore(nextStore: StoreShape): void {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextStore))
}

export function withStudentCount(classroom: Classroom): Classroom {
  const store = readStore()
  const students = store.members.filter((member) => member.classroomId === classroom.id).length

  return {
    ...classroom,
    students,
  }
}
