import { useParams, useNavigate } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { StatusBadge } from "../components/ui/status-badge"
import { SubTaskSection } from "../components/subtasks/subtask-section"
import { BlockerSection } from "../components/blockers/blocker-section"
import { NoteSection } from "../components/notes/note-section"
import { useTaskDetails, useStartTask, useCompleteTask, useReopenTask, useCancelTask } from "../hooks/use-tasks"
import { TaskStatus } from "../lib/constants"
import { ArrowLeft, Play, Check, RotateCcw, X } from "lucide-react"

export function TaskDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const taskId = Number(id)

  const { data: task, isLoading } = useTaskDetails(taskId)
  const startTask = useStartTask()
  const completeTask = useCompleteTask()
  const reopenTask = useReopenTask()
  const cancelTask = useCancelTask()

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
        <div className="h-32 animate-pulse rounded-lg bg-zinc-50 dark:bg-zinc-900" />
      </div>
    )
  }

  if (!task) {
    return (
      <div className="text-center py-12">
        <p className="text-zinc-500">Task not found</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate("/")}>
          Back to Dashboard
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <Button variant="ghost" onClick={() => navigate("/")} className="mb-2">
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <CardTitle className="text-xl">{task.title}</CardTitle>
              <StatusBadge status={task.status} />
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {task.status === TaskStatus.TODO && (
                <Button size="sm" onClick={() => startTask.mutate(task.id)}>
                  <Play className="h-4 w-4" />
                  Start
                </Button>
              )}
              {task.status === TaskStatus.IN_PROGRESS && (
                <>
                  <Button size="sm" variant="secondary" onClick={() => completeTask.mutate(task.id)}>
                    <Check className="h-4 w-4" />
                    Complete
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => cancelTask.mutate(task.id)}>
                    <X className="h-4 w-4" />
                    Cancel
                  </Button>
                </>
              )}
              {task.status === TaskStatus.BLOCKED && (
                <Button size="sm" onClick={() => startTask.mutate(task.id)}>
                  <Play className="h-4 w-4" />
                  Resume
                </Button>
              )}
              {(task.status === TaskStatus.DONE || task.status === TaskStatus.CANCELLED) && (
                <Button size="sm" variant="outline" onClick={() => reopenTask.mutate(task.id)}>
                  <RotateCcw className="h-4 w-4" />
                  Reopen
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardContent className="p-6 space-y-6">
          <SubTaskSection taskId={taskId} />
          <hr className="border-zinc-200 dark:border-zinc-800" />
          <BlockerSection taskId={taskId} />
          <hr className="border-zinc-200 dark:border-zinc-800" />
          <NoteSection taskId={taskId} />
        </CardContent>
      </Card>
    </div>
  )
}
