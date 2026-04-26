import { get } from "./client"
import type { DailyMeshDto } from "../types/report"

export function generateDailyReport(date?: string): Promise<DailyMeshDto> {
  return get<DailyMeshDto>("/reports/generate-daily", date ? { date } : undefined)
}
