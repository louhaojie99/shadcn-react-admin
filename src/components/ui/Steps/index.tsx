import type { ComponentProps, ReactNode } from "react"
import { Check } from "lucide-react"
import { cn } from "@/utils/lib/cn"

export type StepsProps = ComponentProps<"ol"> & {
  current: number
  items: ReadonlyArray<{ key: string; title: ReactNode; description?: ReactNode }>
  onStepChange?: (index: number) => void
}
export function Steps({ items, current, onStepChange, className, ...props }: StepsProps) {
  return (
    <ol className={cn("flex flex-wrap gap-4", className)} {...props}>
      {items.map(({ key, title, description }, index) => {
        const content = (
          <>
            <span
              aria-hidden="true"
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full border",
                index <= current && "border-primary bg-primary text-primary-foreground",
              )}
            >
              {index < current ? <Check size={14} /> : index + 1}
            </span>
            <span>{title}</span>
          </>
        )
        return (
          <li key={key} aria-current={index === current ? "step" : undefined}>
            {onStepChange ? (
              <button
                type="button"
                className="flex items-center gap-2 text-sm"
                onClick={() => onStepChange(index)}
              >
                {content}
              </button>
            ) : (
              <div className="flex items-center gap-2 text-sm">{content}</div>
            )}
            {description && <div className="ms-9 text-sm text-muted-foreground">{description}</div>}
          </li>
        )
      })}
    </ol>
  )
}
