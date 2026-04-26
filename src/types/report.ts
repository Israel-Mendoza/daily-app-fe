import { TaskStatus } from "../lib/constants"

export interface DailyMeshDto {
  date: string
  tasks: TaskSummaryDto[]
  activeBlockers: BlockerResponse[]
  keyNotes: NoteResponse[]
}

export interface TaskSummaryDto {
  id: number
  title: string
  status: TaskStatus
  subTasks: SubTaskSummaryDto[]
  blockers: BlockerResponse[]
  notes: NoteResponse[]
}

export interface SubTaskSummaryDto {
  title: string
  isCompleted: boolean
  completedAt?: string
}

export interface BlockerResponse {
  id: number
  subTaskId?: number
  reason: string
  isResolved: boolean
}

export interface NoteResponse {
  id: number
  subTaskId?: number
  content: string
  category: number
}
