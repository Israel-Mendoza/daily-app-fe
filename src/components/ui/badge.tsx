import * as React from "react"
import { cn } from "../../lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline" | "success" | "warning" | "destructive"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        {
          "border-transparent bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900": variant === "default",
          "border-transparent bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50":
            variant === "secondary",
          "border-zinc-200 dark:border-zinc-800": variant === "outline",
          "border-transparent bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-100":
            variant === "success",
          "border-transparent bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-100":
            variant === "warning",
          "border-transparent bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100":
            variant === "destructive",
        },
        className,
      )}
      {...props}
    />
  )
}

export { Badge }
