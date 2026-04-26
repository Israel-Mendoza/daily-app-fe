import * as React from "react"
import { cn } from "../../lib/utils"
import { Check } from "lucide-react"

interface CheckboxProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  id?: string
}

const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  ({ checked, onCheckedChange, disabled, id, ...props }, ref) => {
    return (
      <button
        ref={ref}
        id={id}
        role="checkbox"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          "peer h-4 w-4 shrink-0 rounded-sm border border-zinc-300 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-600 dark:ring-offset-zinc-950 dark:focus-visible:ring-zinc-600",
          checked && "bg-zinc-900 border-zinc-900 dark:bg-zinc-50 dark:border-zinc-50",
        )}
        {...props}
      >
        {checked && <Check className="h-3.5 w-3.5 text-white dark:text-zinc-900" />}
      </button>
    )
  },
)
Checkbox.displayName = "Checkbox"

export { Checkbox }
