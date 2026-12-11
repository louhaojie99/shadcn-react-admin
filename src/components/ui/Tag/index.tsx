import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/cn"
import { X } from "lucide-react"

export interface TagProps extends ComponentProps<"span"> {
  /** 点击关闭按钮时调用。 */
  onClose?: () => void
  /** 关闭按钮的无障碍名称。 */
  closeLabel?: string
}

export const Tag: FC<TagProps> = (props) => {
  const { children, onClose, closeLabel = "移除标签", className, ...restProps } = props

  return (
    <span
      {...restProps}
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
