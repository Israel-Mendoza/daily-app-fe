export interface Blocker {
  id: number
  taskId: number
  subTaskId?: number
  reason: string
  isResolved: boolean
}

export interface CreateBlockerRequest {
  subTaskId?: number
  reason?: string
  isResolved?: boolean
}

export interface UpdateBlockerRequest {
  subTaskId?: number
  reason?: string
  isResolved?: boolean
}
