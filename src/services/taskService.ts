import type { Task } from '../types/task'
import { readStore, writeStore } from './persistence'

export const taskService = {
  listTasks: async (): Promise<Task[]> => {
    const store = readStore()
    return store.tasks
  },
  createTask: async (payload: Omit<Task, 'id' | 'createdAt'>): Promise<Task> => {
    const store = readStore()
    const createdTask: Task = {
      ...payload,
      id: `task-${store.tasks.length + 1}`,
      createdAt: new Date().toISOString().slice(0, 10),
    }

    store.tasks.unshift(createdTask)
    writeStore(store)
    return createdTask
  },
  getTaskByClassroom: async (classroomId: string): Promise<Task[]> => {
    const store = readStore()
    return store.tasks.filter((task) => task.classroomId === classroomId)
  },
}
