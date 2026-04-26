import { useState } from "react"
import { Button } from "../ui/button"
import { Textarea } from "../ui/textarea"
import { Select } from "../ui/select"
import { useNotes, useCreateNote, useDeleteNote } from "../../hooks/use-notes"
import { NoteType, NoteTypeLabel } from "../../lib/constants"
import { Loader2, Plus, Trash2, StickyNote } from "lucide-react"

const noteTypeOptions = Object.entries(NoteTypeLabel).map(([key, label]) => ({
  value: Number(key),
  label,
}))

export function NoteSection({ taskId }: { taskId: number }) {
  const [content, setContent] = useState("")
  const [category, setCategory] = useState<NoteType>(NoteType.GENERAL)
  const { data: notes, isLoading } = useNotes(taskId)
  const createNote = useCreateNote(taskId)
  const deleteNote = useDeleteNote(taskId)

  const handleAdd = () => {
    if (!content.trim()) return
    createNote.mutate({ content: content.trim(), category })
    setContent("")
    setCategory(NoteType.GENERAL)
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold">Notes</h3>

      <div className="space-y-2">
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Add a note..."
          rows={2}
        />
        <div className="flex gap-2">
          <Select
            value={category}
            onChange={(e) => setCategory(Number(e.target.value) as NoteType)}
            options={noteTypeOptions}
            className="flex-1"
          />
          <Button size="sm" onClick={handleAdd} disabled={!content.trim() || createNote.isPending}>
            {createNote.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            Add
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="text-sm text-zinc-500">Loading...</div>
      ) : !notes?.length ? (
        <div className="text-sm text-zinc-400">No notes</div>
      ) : (
        <div className="space-y-2">
          {notes.map((note) => (
            <div key={note.id} className="rounded-md border border-zinc-200 px-3 py-2 dark:border-zinc-800">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    <StickyNote className="h-3.5 w-3.5 text-zinc-400" />
                    <span className="text-xs font-medium text-zinc-500">{NoteTypeLabel[note.category as NoteType]}</span>
                  </div>
                  <p className="text-sm whitespace-pre-wrap">{note.content}</p>
                </div>
                <Button size="sm" variant="ghost" onClick={() => deleteNote.mutate(note.id)} className="h-7 w-7 p-0 shrink-0">
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
