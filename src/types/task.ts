import { TaskStatus } from "../lib/constants"

export interface Task {
  id: number
  title: string
  status: TaskStatus
}

export interface CreateTaskRequest {
  title: string
  status?: TaskStatus
}

export interface UpdateTaskRequest {
  title?: string
  status?: TaskStatus
}

export interface TaskDetails {
  id: number
  title: string
  status: TaskStatus
  subTasks: SubTaskSummary[]
  blockers: BlockerSummary[]
  notes: NoteSummary[]
}

export interface SubTaskSummary {
  id: number
  title: string
  isCompleted: boolean
  completedAt?: string
}

export interface BlockerSummary {
  id: number
  subTaskId?: number
  reason: string
  isResolved: boolean
}

export interface NoteSummary {
  id: number
  subTaskId?: number
  content: string
  category: number
}
