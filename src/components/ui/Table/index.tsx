import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type TableProps = ComponentProps<"table">

export const Table: FC<TableProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...restProps}
      />
    </div>
  )
}
