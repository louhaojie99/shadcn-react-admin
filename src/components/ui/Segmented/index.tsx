import { RadioGroup } from "radix-ui"
import type { FC, ComponentProps, ReactNode } from "react"
import { cn } from "@/utils/cn"

export interface SegmentedProps extends Omit<ComponentProps<typeof RadioGroup.Root>, "children"> {
  /** 分段选项列表。 */
  options: ReadonlyArray<{
    /** 选项的唯一值。 */
    value: string
    /** 选项显示内容。 */
    label: ReactNode
    /** 是否禁用该选项。 */
    disabled?: boolean
  }>
}

export const Segmented: FC<SegmentedProps> = (props) => {
  const { options, defaultValue, className, ...restProps } = props

  return (
    <RadioGroup.Root
      orientation="horizontal"
      defaultValue={defaultValue ?? options.find((option) => !option.disabled)?.value}
      className={cn(
        "inline-flex rounded-lg bg-muted p-1 data-[orientation=vertical]:flex-col",
        className,
      )}
      {...restProps}
    >
      {options.map((option) => (
        <RadioGroup.Item
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          className="rounded-md px-3 py-1 text-sm disabled:opacity-50 data-[state=checked]:bg-background data-[state=checked]:shadow-sm"
        >
          {option.label}
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  )
}
