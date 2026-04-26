export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5065"

export const TaskStatus = {
  TODO: 0,
  IN_PROGRESS: 1,
  BLOCKED: 2,
  DONE: 3,
  CANCELLED: 4,
} as const

export type TaskStatus = typeof TaskStatus[keyof typeof TaskStatus]

export const TaskStatusLabel: Record<TaskStatus, string> = {
  [TaskStatus.TODO]: "To Do",
  [TaskStatus.IN_PROGRESS]: "In Progress",
  [TaskStatus.BLOCKED]: "Blocked",
  [TaskStatus.DONE]: "Done",
  [TaskStatus.CANCELLED]: "Cancelled",
}

export const NoteType = {
  GENERAL: 0,
  DECISION: 1,
  QUESTION: 2,
  IDEA: 3,
  REFERENCE: 4,
  FOLLOW_UP: 5,
} as const

export type NoteType = typeof NoteType[keyof typeof NoteType]

export const NoteTypeLabel: Record<NoteType, string> = {
  [NoteType.GENERAL]: "General",
  [NoteType.DECISION]: "Decision",
  [NoteType.QUESTION]: "Question",
  [NoteType.IDEA]: "Idea",
  [NoteType.REFERENCE]: "Reference",
  [NoteType.FOLLOW_UP]: "Follow-up",
}
