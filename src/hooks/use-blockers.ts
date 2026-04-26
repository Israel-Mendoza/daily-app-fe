import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import * as blockersApi from "../api/blockers"
import type { CreateBlockerRequest } from "../types/blocker"

export function useBlockers(taskId: number) {
  return useQuery({
    queryKey: ["tasks", taskId, "blockers"],
    queryFn: () => blockersApi.fetchBlockers(taskId),
    enabled: !!taskId,
  })
}

export function useCreateBlocker(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateBlockerRequest) => blockersApi.createBlocker(taskId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "blockers"] })
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "details"] })
    },
  })
}

export function useDeleteBlocker(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => blockersApi.deleteBlocker(taskId, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "blockers"] })
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "details"] })
    },
  })
}

export function useResolveBlocker(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => blockersApi.resolveBlocker(taskId, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "blockers"] })
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "details"] })
    },
  })
}

export function useReopenBlocker(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => blockersApi.reopenBlocker(taskId, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "blockers"] })
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "details"] })
    },
  })
}
