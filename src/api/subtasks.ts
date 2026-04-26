import { get, post, put, patch, del } from "./client"
import type { SubTask, CreateSubTaskRequest, UpdateSubTaskRequest } from "../types/subtask"

export function fetchSubTasks(taskId: number): Promise<SubTask[]> {
  return get<SubTask[]>(`/tasks/${taskId}/subtasks`)
}

export function fetchSubTask(taskId: number, id: number): Promise<SubTask> {
  return get<SubTask>(`/tasks/${taskId}/subtasks/${id}`)
}

export function createSubTask(taskId: number, data: CreateSubTaskRequest): Promise<SubTask> {
  return post<SubTask>(`/tasks/${taskId}/subtasks`, data)
}

export function updateSubTask(taskId: number, id: number, data: UpdateSubTaskRequest): Promise<SubTask> {
  return put<SubTask>(`/tasks/${taskId}/subtasks/${id}`, data)
}

export function patchSubTask(taskId: number, id: number, data: UpdateSubTaskRequest): Promise<SubTask> {
  return patch<SubTask>(`/tasks/${taskId}/subtasks/${id}`, data)
}

export function deleteSubTask(taskId: number, id: number): Promise<void> {
  return del<void>(`/tasks/${taskId}/subtasks/${id}`)
}

export function completeSubTask(taskId: number, id: number): Promise<void> {
  return post<void>(`/tasks/${taskId}/subtasks/${id}/complete`)
}

export function reopenSubTask(taskId: number, id: number): Promise<void> {
  return post<void>(`/tasks/${taskId}/subtasks/${id}/reopen`)
}
