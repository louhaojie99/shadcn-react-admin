import { Tabs as Primitive } from "radix-ui"
import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/utils/lib/cn"

export type TabsProps = Omit<ComponentProps<typeof Primitive.Root>, "children"> & {
  items: ReadonlyArray<{ value: string; label: ReactNode; content: ReactNode; disabled?: boolean }>
  label: string
}
export function Tabs({
  items,
  label,
  defaultValue,
  className,
  orientation = "horizontal",
  ...props
}: TabsProps) {
  return (
    <Primitive.Root
      orientation={orientation}
      defaultValue={defaultValue ?? items.find((item) => !item.disabled)?.value}
      className={cn("flex gap-3", orientation === "horizontal" && "flex-col", className)}
      {...props}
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
