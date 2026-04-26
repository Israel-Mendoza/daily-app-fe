import { Badge } from "./badge"
import { TaskStatus, TaskStatusLabel } from "../../lib/constants"

const statusVariant: Record<TaskStatus, "default" | "secondary" | "outline" | "success" | "warning" | "destructive"> = {
  [TaskStatus.TODO]: "secondary",
  [TaskStatus.IN_PROGRESS]: "default",
  [TaskStatus.BLOCKED]: "destructive",
  [TaskStatus.DONE]: "success",
  [TaskStatus.CANCELLED]: "outline",
}

export function StatusBadge({ status }: { status: TaskStatus }) {
  return <Badge variant={statusVariant[status]}>{TaskStatusLabel[status]}</Badge>
}
