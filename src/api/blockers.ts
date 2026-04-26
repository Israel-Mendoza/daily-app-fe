import { get, post, put, patch, del } from "./client"
import type { Blocker, CreateBlockerRequest, UpdateBlockerRequest } from "../types/blocker"

export function fetchBlockers(taskId: number): Promise<Blocker[]> {
  return get<Blocker[]>(`/tasks/${taskId}/blockers`)
}

export function fetchBlocker(taskId: number, id: number): Promise<Blocker> {
  return get<Blocker>(`/tasks/${taskId}/blockers/${id}`)
}

export function createBlocker(taskId: number, data: CreateBlockerRequest): Promise<Blocker> {
  return post<Blocker>(`/tasks/${taskId}/blockers`, data)
}

export function updateBlocker(taskId: number, id: number, data: UpdateBlockerRequest): Promise<Blocker> {
  return put<Blocker>(`/tasks/${taskId}/blockers/${id}`, data)
}

export function patchBlocker(taskId: number, id: number, data: UpdateBlockerRequest): Promise<Blocker> {
  return patch<Blocker>(`/tasks/${taskId}/blockers/${id}`, data)
}

export function deleteBlocker(taskId: number, id: number): Promise<void> {
  return del<void>(`/tasks/${taskId}/blockers/${id}`)
}

export function resolveBlocker(taskId: number, id: number): Promise<void> {
  return post<void>(`/tasks/${taskId}/blockers/${id}/resolve`)
}

export function reopenBlocker(taskId: number, id: number): Promise<void> {
  return post<void>(`/tasks/${taskId}/blockers/${id}/reopen`)
}
