export enum Importance {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D',
}

export interface Task {
  id: string
  title: string
  description?: string
  importance: Importance
  urgency: number
  completed: boolean
  dueDate?: string
  createdAt: string
  updatedAt: string
}

export interface CreateTaskDto {
  title: string
  description?: string
  importance?: Importance
  urgency?: number
  dueDate?: string
}

export interface UpdateTaskDto {
  title?: string
  description?: string
  importance?: Importance
  urgency?: number
  completed?: boolean
  dueDate?: string
}

export interface User {
  id: string
  phone: string
  nickname: string
}
