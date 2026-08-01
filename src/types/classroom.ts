export interface Classroom {
  id: string
  teacherId: string
  classroomName: string
  subject: string
  description: string
  academicYear: string
  joinCode: string
  students: number
}

export interface ClassroomMember {
  id: string
  classroomId: string
  studentId: string
  studentName: string
}
