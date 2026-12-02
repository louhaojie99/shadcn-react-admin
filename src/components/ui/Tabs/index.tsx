import { Tabs as Primitive } from "radix-ui"
import type { FC, ComponentProps, ReactNode } from "react"
import { cn } from "@/utils/lib/cn"

export type TabsProps = Omit<ComponentProps<typeof Primitive.Root>, "children"> & {
  /** 标签页列表。 */
  items: ReadonlyArray<{
    /** 标签页的唯一值。 */
    value: string
    /** 标签显示内容。 */
    label: ReactNode
    /** 标签页对应的面板内容。 */
    content: ReactNode
    /** 是否禁用该标签页。 */
    disabled?: boolean
  }>
  /** 标签组的无障碍名称。 */
  label: string
}

export const Tabs: FC<TabsProps> = (props) => {
  const { items, label, defaultValue, className, orientation = "horizontal", ...restProps } = props

  return (
    <Primitive.Root
      orientation={orientation}
      defaultValue={defaultValue ?? items.find((item) => !item.disabled)?.value}
      className={cn("flex gap-3", orientation === "horizontal" && "flex-col", className)}
      {...restProps}
    >
      <Primitive.List
        aria-label={label}
        className={cn(
          "inline-flex w-fit rounded-lg bg-muted p-1",
          orientation === "vertical" && "flex-col",
        )}
      >
        {items.map((item) => (
          <Primitive.Trigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className="rounded-md px-3 py-1 text-sm disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:shadow-sm"
          >
            {item.label}
          </Primitive.Trigger>
        ))}
      </Primitive.List>
      {items.map((item) => (
        <Primitive.Content key={item.value} value={item.value}>
          {item.content}
        </Primitive.Content>
      ))}
    </Primitive.Root>
  )
}
