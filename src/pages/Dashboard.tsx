import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Card, CardContent, CardHeader } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Dialog } from "../components/ui/dialog"
import { TaskList } from "../components/tasks/task-list"
import { TaskForm } from "../components/tasks/task-form"
import { useTasks, useCreateTask, useDeleteTask, useStartTask, useCompleteTask, useReopenTask, useCancelTask } from "../hooks/use-tasks"
import { TaskStatus } from "../lib/constants"
import { Plus, FileText } from "lucide-react"

export function Dashboard() {
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const navigate = useNavigate()

  const { data: tasks = [], isLoading } = useTasks()
  const createTask = useCreateTask()
  const deleteTask = useDeleteTask()
  const startTask = useStartTask()
  const completeTask = useCompleteTask()
  const reopenTask = useReopenTask()
  const cancelTask = useCancelTask()

  const handleCreateTask = (data: { title: string; status: TaskStatus }) => {
    createTask.mutate(data, {
      onSuccess: () => setShowCreateDialog(false),
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-zinc-500 mt-1">Manage your daily tasks</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => navigate("/reports")}>
            <FileText className="h-4 w-4" />
            Generate Report
          </Button>
          <Button onClick={() => setShowCreateDialog(true)}>
            <Plus className="h-4 w-4" />
            New Task
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <h2 className="text-lg font-semibold">Tasks</h2>
        </CardHeader>
        <CardContent>
          <TaskList
            tasks={tasks}
            onStart={(id) => startTask.mutate(id)}
            onComplete={(id) => completeTask.mutate(id)}
            onReopen={(id) => reopenTask.mutate(id)}
            onCancel={(id) => cancelTask.mutate(id)}
            onDelete={(id) => {
              if (confirm("Are you sure you want to delete this task?")) {
                deleteTask.mutate(id)
              }
            }}
            isLoading={isLoading}
          />
        </CardContent>
      </Card>

      <Dialog open={showCreateDialog} onClose={() => setShowCreateDialog(false)} title="Create New Task">
        <TaskForm
          onSubmit={handleCreateTask}
          onCancel={() => setShowCreateDialog(false)}
        />
      </Dialog>
    </div>
  )
}
