import { NoteType } from "../lib/constants"

export interface Note {
  id: number
  taskId: number
  subTaskId?: number
  content: string
  category: NoteType
}

export interface CreateNoteRequest {
  subTaskId?: number
  content?: string
  category: NoteType
}

export interface UpdateNoteRequest {
  content?: string
  category?: NoteType
}
