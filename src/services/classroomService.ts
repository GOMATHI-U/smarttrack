import type { Classroom, ClassroomMember } from '../types/classroom'
import { readStore, withStudentCount, writeStore } from './persistence'

export const classroomService = {
  listClassrooms: async (): Promise<Classroom[]> => {
    const store = readStore()
    return store.classrooms.map((classroom) => withStudentCount(classroom))
  },
  getClassroom: async (id: string): Promise<Classroom | undefined> => {
    const store = readStore()
    const selected = store.classrooms.find((classroom) => classroom.id === id)
    return selected ? withStudentCount(selected) : undefined
  },
  getClassroomByJoinCode: async (joinCode: string): Promise<Classroom | undefined> => {
    const store = readStore()
    const selected = store.classrooms.find(
      (classroom) => classroom.joinCode.toLowerCase() === joinCode.trim().toLowerCase(),
    )
    return selected ? withStudentCount(selected) : undefined
  },
  listMembers: async (classroomId: string): Promise<ClassroomMember[]> => {
    const store = readStore()
    return store.members.filter((member) => member.classroomId === classroomId)
  },
  listJoinedClassrooms: async (studentId: string): Promise<Classroom[]> => {
    const store = readStore()
    const joinedIds = store.members
      .filter((member) => member.studentId === studentId)
      .map((member) => member.classroomId)

    return store.classrooms
      .filter((classroom) => joinedIds.includes(classroom.id))
      .map((classroom) => withStudentCount(classroom))
  },
  joinClassroom: async (input: {
    joinCode: string
    studentId: string
    studentName: string
  }): Promise<Classroom> => {
    const store = readStore()
    const classroom = store.classrooms.find(
      (item) => item.joinCode.toLowerCase() === input.joinCode.trim().toLowerCase(),
    )

    if (!classroom) {
      throw new Error('Invalid classroom code. Please check the join code provided by your teacher.')
    }

    const alreadyJoined = store.members.some(
      (member) => member.classroomId === classroom.id && member.studentId === input.studentId,
    )

    if (!alreadyJoined) {
      store.members.push({
        id: `member-${store.members.length + 1}`,
        classroomId: classroom.id,
        studentId: input.studentId,
        studentName: input.studentName,
      })
    }

    writeStore(store)
    return withStudentCount(classroom)
  },
  createClassroom: async (payload: Omit<Classroom, 'id' | 'students'>): Promise<Classroom> => {
    const store = readStore()
    const nextClassroom: Classroom = {
      ...payload,
      id: `class-${store.classrooms.length + 1}`,
      students: 0,
    }

    store.classrooms.push(nextClassroom)
    writeStore(store)
    return nextClassroom
  },
  deleteClassroom: async (classroomId: string): Promise<void> => {
    const store = readStore()
    store.classrooms = store.classrooms.filter((item) => item.id !== classroomId)
    store.members = store.members.filter((member) => member.classroomId !== classroomId)
    writeStore(store)
  },
}
