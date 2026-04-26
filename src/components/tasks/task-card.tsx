import { useNavigate } from "react-router-dom"
import { Card, CardContent } from "../ui/card"
import { StatusBadge } from "../ui/status-badge"
import { Button } from "../ui/button"
import type { Task } from "../../types/task"
import { TaskStatus } from "../../lib/constants"
import { Play, Check, RotateCcw, X, ChevronRight, Trash2 } from "lucide-react"

interface TaskCardProps {
  task: Task
  onStart: (id: number) => void
  onComplete: (id: number) => void
  onReopen: (id: number) => void
  onCancel: (id: number) => void
  onDelete: (id: number) => void
}

export function TaskCard({ task, onStart, onComplete, onReopen, onCancel, onDelete }: TaskCardProps) {
  const navigate = useNavigate()

  const actionButtons = () => {
    switch (task.status) {
      case TaskStatus.TODO:
        return (
          <Button size="sm" variant="secondary" onClick={() => onStart(task.id)} title="Start">
            <Play className="h-3.5 w-3.5" />
            Start
          </Button>
        )
      case TaskStatus.IN_PROGRESS:
        return (
          <>
            <Button size="sm" variant="secondary" onClick={() => onComplete(task.id)} title="Complete">
              <Check className="h-3.5 w-3.5" />
              Done
            </Button>
            <Button size="sm" variant="outline" onClick={() => onCancel(task.id)} title="Cancel">
              <X className="h-3.5 w-3.5" />
            </Button>
          </>
        )
      case TaskStatus.BLOCKED:
        return (
          <Button size="sm" variant="secondary" onClick={() => onStart(task.id)} title="Unblock & Start">
            <Play className="h-3.5 w-3.5" />
            Resume
          </Button>
        )
      case TaskStatus.DONE:
        return (
          <Button size="sm" variant="outline" onClick={() => onReopen(task.id)} title="Reopen">
            <RotateCcw className="h-3.5 w-3.5" />
            Reopen
          </Button>
        )
      case TaskStatus.CANCELLED:
        return (
          <Button size="sm" variant="outline" onClick={() => onReopen(task.id)} title="Reopen">
            <RotateCcw className="h-3.5 w-3.5" />
            Reopen
          </Button>
        )
    }
  }

  return (
    <Card className="group">
      <CardContent className="flex items-center gap-3 p-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium truncate">{task.title}</span>
            <StatusBadge status={task.status} />
          </div>
        </div>
        <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          {actionButtons()}
          <Button
            size="sm"
            variant="destructive"
            onClick={() => onDelete(task.id)}
            title="Delete"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => navigate(`/tasks/${task.id}`)}
            title="View details"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
