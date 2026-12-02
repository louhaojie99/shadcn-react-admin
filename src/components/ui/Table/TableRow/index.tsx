import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type TableRowProps = ComponentProps<"tr">

export const TableRow: FC<TableRowProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className,
      )}
      {...restProps}
    />
  )
}
