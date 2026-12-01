import type { ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"
import { X } from "lucide-react"

export type TagProps = ComponentProps<"span"> & { onClose?: () => void; closeLabel?: string }
export function Tag({ children, onClose, closeLabel = "移除标签", className, ...props }: TagProps) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex items-center gap-1 rounded border bg-muted px-2 py-0.5 text-xs",
        className,
      )}
    >
      {children}
      {onClose && (
        <button type="button" aria-label={closeLabel} onClick={onClose}>
          <X size={14} aria-hidden />
        </button>
      )}
    </span>
  )
}
