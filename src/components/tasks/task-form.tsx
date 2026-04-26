import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { TaskStatus, TaskStatusLabel } from "../../lib/constants"

interface TaskFormProps {
  onSubmit: (data: { title: string; status: TaskStatus }) => void
  onCancel: () => void
  initial?: { title: string; status: TaskStatus }
}

export function TaskForm({ onSubmit, onCancel, initial }: TaskFormProps) {
  const [title, setTitle] = useState(initial?.title ?? "")
  const [status, setStatus] = useState<TaskStatus>(initial?.status ?? TaskStatus.TODO)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({ title: title.trim(), status })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium">Title</label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What are you working on?"
          autoFocus
        />
      </div>
      <div>
        <label className="text-sm font-medium">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(Number(e.target.value) as TaskStatus)}
          className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm dark:border-zinc-800"
        >
          {Object.entries(TaskStatusLabel).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!title.trim()}>
          {initial ? "Update" : "Create"}
        </Button>
      </div>
    </form>
  )
}
