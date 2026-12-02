import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type TableHeaderProps = ComponentProps<"thead">

export const TableHeader: FC<TableHeaderProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <thead data-slot="table-header" className={cn("[&_tr]:border-b", className)} {...restProps} />
  )
}
