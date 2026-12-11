import type { FC, ComponentProps, ReactNode } from "react"
import { Check } from "lucide-react"
import { cn } from "@/utils/cn"

export interface StepsProps extends ComponentProps<"ol"> {
  /** 当前步骤的索引，从 0 开始。 */
  current: number
  /** 按顺序展示的步骤。 */
  items: ReadonlyArray<{
    /** 步骤的唯一标识。 */
    key: string
    /** 步骤标题。 */
    title: ReactNode
    /** 步骤说明。 */
    description?: ReactNode
  }>
  /** 点击步骤时接收其索引。 */
  onStepChange?: (index: number) => void
}

export const Steps: FC<StepsProps> = (props) => {
  const { items, current, onStepChange, className, ...restProps } = props

  return (
    <ol className={cn("flex flex-wrap gap-4", className)} {...restProps}>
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
