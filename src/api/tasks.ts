import { get, post, put, patch, del } from "./client"
import type { Task, TaskDetails, CreateTaskRequest, UpdateTaskRequest } from "../types/task"

export function fetchTasks(): Promise<Task[]> {
  return get<Task[]>("/tasks")
}

export function fetchTask(id: number): Promise<Task> {
  return get<Task>(`/tasks/${id}`)
}

export function fetchTaskDetails(id: number): Promise<TaskDetails> {
  return get<TaskDetails>(`/tasks/${id}/details`)
}

export function createTask(data: CreateTaskRequest): Promise<Task> {
  return post<Task>("/tasks", data)
}

export function updateTask(id: number, data: UpdateTaskRequest): Promise<Task> {
  return put<Task>(`/tasks/${id}`, data)
}

export function patchTask(id: number, data: UpdateTaskRequest): Promise<Task> {
  return patch<Task>(`/tasks/${id}`, data)
}

export function deleteTask(id: number): Promise<void> {
  return del<void>(`/tasks/${id}`)
}

export function startTask(id: number): Promise<void> {
  return post<void>(`/tasks/${id}/start`)
}

export function completeTask(id: number): Promise<void> {
  return post<void>(`/tasks/${id}/complete`)
}

export function reopenTask(id: number): Promise<void> {
  return post<void>(`/tasks/${id}/reopen`)
}

export function cancelTask(id: number): Promise<void> {
  return post<void>(`/tasks/${id}/cancel`)
}
