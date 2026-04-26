import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import * as notesApi from "../api/notes"
import type { CreateNoteRequest, UpdateNoteRequest } from "../types/note"

export function useNotes(taskId: number) {
  return useQuery({
    queryKey: ["tasks", taskId, "notes"],
    queryFn: () => notesApi.fetchNotes(taskId),
    enabled: !!taskId,
  })
}

export function useCreateNote(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateNoteRequest) => notesApi.createNote(taskId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "notes"] })
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "details"] })
    },
  })
}

export function useUpdateNote(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateNoteRequest }) =>
      notesApi.updateNote(taskId, id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "notes"] })
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "details"] })
    },
  })
}

export function useDeleteNote(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => notesApi.deleteNote(taskId, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "notes"] })
      queryClient.invalidateQueries({ queryKey: ["tasks", taskId, "details"] })
    },
  })
}
