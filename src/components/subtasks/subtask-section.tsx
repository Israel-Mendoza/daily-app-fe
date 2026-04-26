import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Checkbox } from "../ui/checkbox"
import { useSubTasks, useCreateSubTask, useDeleteSubTask, useCompleteSubTask, useReopenSubTask } from "../../hooks/use-subtasks"
import { Loader2, Plus, Trash2 } from "lucide-react"

export function SubTaskSection({ taskId }: { taskId: number }) {
  const [newTitle, setNewTitle] = useState("")
  const { data: subtasks, isLoading } = useSubTasks(taskId)
  const createSubTask = useCreateSubTask(taskId)
  const deleteSubTask = useDeleteSubTask(taskId)
  const completeSubTask = useCompleteSubTask(taskId)
  const reopenSubTask = useReopenSubTask(taskId)

  const handleAdd = () => {
    if (!newTitle.trim()) return
    createSubTask.mutate({ title: newTitle.trim() })
    setNewTitle("")
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold">Subtasks</h3>

      <div className="flex gap-2">
        <Input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add a subtask..."
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <Button size="sm" onClick={handleAdd} disabled={!newTitle.trim() || createSubTask.isPending}>
          {createSubTask.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
        </Button>
      </div>

      {isLoading ? (
        <div className="text-sm text-zinc-500">Loading...</div>
      ) : !subtasks?.length ? (
        <div className="text-sm text-zinc-400">No subtasks</div>
      ) : (
        <div className="space-y-1.5">
          {subtasks.map((st) => (
            <div key={st.id} className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-900">
              <Checkbox
                checked={st.isCompleted}
                onCheckedChange={(checked) => {
                  if (checked) completeSubTask.mutate(st.id)
                  else reopenSubTask.mutate(st.id)
                }}
              />
              <span className={`flex-1 text-sm ${st.isCompleted ? "line-through text-zinc-400" : ""}`}>
                {st.title}
              </span>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => deleteSubTask.mutate(st.id)}
                className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
