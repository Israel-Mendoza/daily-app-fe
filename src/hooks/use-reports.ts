import { useQuery } from "@tanstack/react-query"
import { generateDailyReport } from "../api/reports"

export function useDailyReport(date?: string) {
  return useQuery({
    queryKey: ["reports", "daily", date],
    queryFn: () => generateDailyReport(date),
    enabled: false, // Only generate on user action
    staleTime: 0,
  })
}
