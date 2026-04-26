import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import * as subtasksApi from "../api/subtasks"
import type { CreateSubTaskRequest, UpdateSubTaskRequest } from "../types/subtask"

export function useSubTasks(taskId: number) {
  return useQuery({
    queryKey: ["tasks", taskId, "subtasks"],
    queryFn: () => subtasksApi.fetchSubTasks(taskId),
    enabled: !!taskId,
  })
}

export function useCreateSubTask(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateSubTaskRequest) => subtasksApi.createSubTask(taskId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "subtasks"] })
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "details"] })
    },
  })
}

export function useUpdateSubTask(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateSubTaskRequest }) =>
      subtasksApi.updateSubTask(taskId, id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "subtasks"] })
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "details"] })
    },
  })
}

export function useDeleteSubTask(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => subtasksApi.deleteSubTask(taskId, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "subtasks"] })
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "details"] })
    },
  })
}

export function useCompleteSubTask(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => subtasksApi.completeSubTask(taskId, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "subtasks"] })
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "details"] })
    },
  })
}

export function useReopenSubTask(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => subtasksApi.reopenSubTask(taskId, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "subtasks"] })
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "details"] })
    },
  })
}
