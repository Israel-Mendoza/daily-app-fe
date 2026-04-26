import type { Task } from "../../types/task"
import { TaskCard } from "./task-card"

interface TaskListProps {
  tasks: Task[]
  onStart: (id: number) => void
  onComplete: (id: number) => void
  onReopen: (id: number) => void
  onCancel: (id: number) => void
  onDelete: (id: number) => void
  isLoading: boolean
}

export function TaskList({ tasks, onStart, onComplete, onReopen, onCancel, onDelete, isLoading }: TaskListProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 rounded-lg border border-zinc-200 bg-zinc-50 animate-pulse dark:border-zinc-800 dark:bg-zinc-900" />
        ))}
      </div>
    )
  }

  if (tasks.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-200 p-8 text-center text-sm text-zinc-500 dark:border-zinc-800">
        No tasks yet. Create your first task to get started.
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onStart={onStart}
          onComplete={onComplete}
          onReopen={onReopen}
          onCancel={onCancel}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
