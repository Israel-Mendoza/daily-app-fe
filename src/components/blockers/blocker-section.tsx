import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { useBlockers, useCreateBlocker, useDeleteBlocker, useResolveBlocker, useReopenBlocker } from "../../hooks/use-blockers"
import { Loader2, Plus, Trash2, AlertCircle, CheckCircle2 } from "lucide-react"

export function BlockerSection({ taskId }: { taskId: number }) {
  const [newReason, setNewReason] = useState("")
  const { data: blockers, isLoading } = useBlockers(taskId)
  const createBlocker = useCreateBlocker(taskId)
  const deleteBlocker = useDeleteBlocker(taskId)
  const resolveBlocker = useResolveBlocker(taskId)
  const reopenBlocker = useReopenBlocker(taskId)

  const handleAdd = () => {
    if (!newReason.trim()) return
    createBlocker.mutate({ reason: newReason.trim() })
    setNewReason("")
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold">Blockers</h3>

      <div className="flex gap-2">
        <Input
          value={newReason}
          onChange={(e) => setNewReason(e.target.value)}
          placeholder="What's blocking you?"
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <Button size="sm" onClick={handleAdd} disabled={!newReason.trim() || createBlocker.isPending}>
          {createBlocker.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
        </Button>
      </div>

      {isLoading ? (
        <div className="text-sm text-zinc-500">Loading...</div>
      ) : !blockers?.length ? (
        <div className="text-sm text-zinc-400">No blockers</div>
      ) : (
        <div className="space-y-1.5">
          {blockers.map((b) => (
            <div key={b.id} className="flex items-center gap-2 rounded-md border border-zinc-200 px-3 py-2 dark:border-zinc-800">
              {b.isResolved ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
              )}
              <span className={`flex-1 text-sm ${b.isResolved ? "line-through text-zinc-400" : ""}`}>
                {b.reason}
              </span>
              {!b.isResolved && (
                <Button size="sm" variant="secondary" onClick={() => resolveBlocker.mutate(b.id)} className="h-7 text-xs">
                  Resolve
                </Button>
              )}
              {b.isResolved && (
                <Button size="sm" variant="ghost" onClick={() => reopenBlocker.mutate(b.id)} className="h-7 text-xs">
                  Reopen
                </Button>
              )}
              <Button size="sm" variant="ghost" onClick={() => deleteBlocker.mutate(b.id)} className="h-7 w-7 p-0">
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
