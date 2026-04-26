import { useState } from "react"
import { Button } from "../ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { useDailyReport } from "../../hooks/use-reports"
import type { DailyMeshDto } from "../../types/report"
import { TaskStatus } from "../../lib/constants"
import { Loader2, Copy, CheckCheck, AlertCircle, StickyNote } from "lucide-react"

function formatDate(date: Date): string {
  return date.toISOString()
}

function formatDateDisplay(dateStr: string): string {
  try {
    const d = new Date(dateStr)
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch {
    return dateStr
  }
}

function generateReportText(report: DailyMeshDto): string {
  const date = formatDateDisplay(report.date)
  const lines: string[] = [
    `# Daily Stand-up Report — ${date}`,
    "",
    "## ✅ Completed",
    "",
  ]

  const completed: string[] = []
  const inProgress: string[] = []
  const todo: string[] = []
  const blocked: string[] = []

  for (const task of report.tasks) {
    const doneSubtasks = task.subTasks.filter((s) => s.isCompleted).map((s) => `  - ${s.title}`)
    const pendingSubtasks = task.subTasks.filter((s) => !s.isCompleted).map((s) => `  - ${s.title}`)

    let entry = `- **${task.title}**`
    if (doneSubtasks.length > 0) {
      entry += `\n${doneSubtasks.join("\n")}`
    }

    switch (task.status) {
      case TaskStatus.DONE:
        completed.push(entry)
        break
      case TaskStatus.IN_PROGRESS:
        if (pendingSubtasks.length > 0) {
          entry += `\n${pendingSubtasks.map((s) => `  - ⏳ ${s}`).join("\n")}`
        }
        inProgress.push(entry)
        break
      case TaskStatus.BLOCKED:
        blocked.push(entry)
        break
      default:
        if (pendingSubtasks.length > 0) {
          entry += `\n${pendingSubtasks.map((s) => `  - 📋 ${s}`).join("\n")}`
        }
        todo.push(entry)
        break
    }
  }

  if (completed.length > 0) {
    lines.push(...completed, "")
  } else {
    lines.push("Nothing completed yet.", "")
  }

  lines.push("## 🚧 In Progress", "")
  if (inProgress.length > 0) {
    lines.push(...inProgress, "")
  } else {
    lines.push("Nothing in progress.", "")
  }

  if (todo.length > 0) {
    lines.push("## 📋 To Do", "")
    lines.push(...todo, "")
  }

  if (blocked.length > 0) {
    lines.push("## 🚫 Blocked", "")
    lines.push(...blocked, "")
  }

  if (report.activeBlockers.length > 0) {
    lines.push("## ⚠️ Active Blockers", "")
    for (const blocker of report.activeBlockers) {
      lines.push(`- ${blocker.reason}`)
    }
    lines.push("")
  }

  if (report.keyNotes.length > 0) {
    lines.push("## 📝 Notes", "")
    for (const note of report.keyNotes) {
      lines.push(`- ${note.content}`)
    }
    lines.push("")
  }

  return lines.join("\n")
}

export function ReportView() {
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  const [selectedDate, setSelectedDate] = useState(formatDate(yesterday).split("T")[0])
  const [report, setReport] = useState<DailyMeshDto | null>(null)
  const [copied, setCopied] = useState(false)

  const { refetch, isFetching, error } = useDailyReport(selectedDate)

  const handleGenerate = async () => {
    const result = await refetch()
    if (result.data) {
      setReport(result.data)
    }
  }

  const handleCopy = () => {
    if (!report) return
    const text = generateReportText(report)
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Daily Report</h1>
        <p className="text-sm text-zinc-500 mt-1">Generate your daily stand-up report</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <label className="text-sm font-medium mb-1 block">Select Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm dark:border-zinc-800"
              />
            </div>
            <Button onClick={handleGenerate} disabled={isFetching} className="shrink-0">
              {isFetching ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Report"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {error && (
        <Card className="border-red-200 dark:border-red-900">
          <CardContent className="p-4 flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
            <AlertCircle className="h-4 w-4" />
            Failed to generate report. Make sure the backend is running.
          </CardContent>
        </Card>
      )}

      {report && (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              Report for {formatDateDisplay(report.date)}
            </h2>
            <Button variant="outline" size="sm" onClick={handleCopy}>
              {copied ? (
                <>
                  <CheckCheck className="h-4 w-4" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy to Clipboard
                </>
              )}
            </Button>
          </div>

          <Card>
            <CardContent className="p-6 space-y-6">
              {/* Completed Tasks */}
              <section>
                <h3 className="text-sm font-semibold text-emerald-600 mb-2">✅ Completed</h3>
                {report.tasks.filter((t) => t.status === TaskStatus.DONE).length === 0 ? (
                  <p className="text-sm text-zinc-400">Nothing completed yet.</p>
                ) : (
                  <div className="space-y-2">
                    {report.tasks
                      .filter((t) => t.status === TaskStatus.DONE)
                      .map((t) => (
                        <div key={t.id} className="text-sm">
                          <span className="font-medium">{t.title}</span>
                          {t.subTasks.filter((s) => s.isCompleted).length > 0 && (
                            <ul className="ml-4 mt-1 space-y-0.5">
                              {t.subTasks
                                .filter((s) => s.isCompleted)
                                .map((s, i) => (
                                  <li key={i} className="text-zinc-500">
                                    ✓ {s.title}
                                  </li>
                                ))}
                            </ul>
                          )}
                        </div>
                      ))}
                  </div>
                )}
              </section>

              <hr className="border-zinc-200 dark:border-zinc-800" />

              {/* In Progress */}
              <section>
                <h3 className="text-sm font-semibold text-zinc-600 mb-2">🚧 In Progress</h3>
                {report.tasks.filter((t) => t.status === TaskStatus.IN_PROGRESS).length === 0 ? (
                  <p className="text-sm text-zinc-400">Nothing in progress.</p>
                ) : (
                  <div className="space-y-2">
                    {report.tasks
                      .filter((t) => t.status === TaskStatus.IN_PROGRESS)
                      .map((t) => (
                        <div key={t.id} className="text-sm">
                          <span className="font-medium">{t.title}</span>
                          {t.subTasks.filter((s) => !s.isCompleted).length > 0 && (
                            <ul className="ml-4 mt-1 space-y-0.5">
                              {t.subTasks
                                .filter((s) => !s.isCompleted)
                                .map((s, i) => (
                                  <li key={i} className="text-zinc-500">
                                    ⏳ {s.title}
                                  </li>
                                ))}
                            </ul>
                          )}
                        </div>
                      ))}
                  </div>
                )}
              </section>

              <hr className="border-zinc-200 dark:border-zinc-800" />

              {/* To Do */}
              {report.tasks.filter((t) => t.status === TaskStatus.TODO || t.status === TaskStatus.CANCELLED).length > 0 && (
                <>
                  <section>
                    <h3 className="text-sm font-semibold text-zinc-600 mb-2">📋 To Do</h3>
                    <div className="space-y-2">
                      {report.tasks
                        .filter((t) => t.status === TaskStatus.TODO)
                        .map((t) => (
                          <div key={t.id} className="text-sm">
                            <span className="font-medium">{t.title}</span>
                          </div>
                        ))}
                    </div>
                  </section>
                  <hr className="border-zinc-200 dark:border-zinc-800" />
                </>
              )}

              {/* Active Blockers */}
              {report.activeBlockers.length > 0 && (
                <>
                  <section>
                    <h3 className="text-sm font-semibold text-red-600 mb-2">
                      <AlertCircle className="h-4 w-4 inline mr-1" />
                      Active Blockers
                    </h3>
                    <div className="space-y-1">
                      {report.activeBlockers.map((b) => (
                        <div key={b.id} className="flex items-center gap-2 text-sm">
                          <span>•</span>
                          <span>{b.reason}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                  <hr className="border-zinc-200 dark:border-zinc-800" />
                </>
              )}

              {/* Key Notes */}
              {report.keyNotes.length > 0 && (
                <section>
                  <h3 className="text-sm font-semibold text-zinc-600 mb-2">
                    <StickyNote className="h-4 w-4 inline mr-1" />
                    Key Notes
                  </h3>
                  <div className="space-y-1">
                    {report.keyNotes.map((n) => (
                      <div key={n.id} className="text-sm text-zinc-600 dark:text-zinc-400">
                        • {n.content}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Blocked Tasks */}
              {report.tasks.filter((t) => t.status === TaskStatus.BLOCKED).length > 0 && (
                <>
                  <hr className="border-zinc-200 dark:border-zinc-800" />
                  <section>
                    <h3 className="text-sm font-semibold text-red-600 mb-2">🚫 Blocked Tasks</h3>
                    <div className="space-y-2">
                      {report.tasks
                        .filter((t) => t.status === TaskStatus.BLOCKED)
                        .map((t) => (
                          <div key={t.id} className="text-sm">
                            <span className="font-medium">{t.title}</span>
                          </div>
                        ))}
                    </div>
                  </section>
                </>
              )}
            </CardContent>
          </Card>

          {/* Raw markdown version */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Markdown Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="text-xs whitespace-pre-wrap rounded-md bg-zinc-50 p-4 dark:bg-zinc-900 overflow-x-auto">
                {generateReportText(report)}
              </pre>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
