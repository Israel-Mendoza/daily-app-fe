import { get, post, put, patch, del } from "./client"
import type { Note, CreateNoteRequest, UpdateNoteRequest } from "../types/note"

export function fetchNotes(taskId: number): Promise<Note[]> {
  return get<Note[]>(`/tasks/${taskId}/notes`)
}

export function fetchNote(taskId: number, id: number): Promise<Note> {
  return get<Note>(`/tasks/${taskId}/notes/${id}`)
}

export function createNote(taskId: number, data: CreateNoteRequest): Promise<Note> {
  return post<Note>(`/tasks/${taskId}/notes`, data)
}

export function updateNote(taskId: number, id: number, data: UpdateNoteRequest): Promise<Note> {
  return put<Note>(`/tasks/${taskId}/notes/${id}`, data)
}

export function patchNote(taskId: number, id: number, data: UpdateNoteRequest): Promise<Note> {
  return patch<Note>(`/tasks/${taskId}/notes/${id}`, data)
}

export function deleteNote(taskId: number, id: number): Promise<void> {
  return del<void>(`/tasks/${taskId}/notes/${id}`)
}
