import type { FC } from "react"
import { cn } from "@/utils/cn"
import type { TableHeaderProps } from "../types"

export type { TableHeaderProps } from "../types"

export const TableHeader: FC<TableHeaderProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <thead data-slot="table-header" className={cn("[&_tr]:border-b", className)} {...restProps} />
  )
}
