export interface SubTask {
  id: number
  taskId: number
  title: string
  isCompleted: boolean
  completedAt?: string
}

export interface CreateSubTaskRequest {
  title: string
  isCompleted?: boolean
}

export interface UpdateSubTaskRequest {
  title?: string
  isCompleted?: boolean
}
