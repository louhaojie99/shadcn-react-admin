import type { FC } from "react"
import { ArrowDown, ArrowDownUp, ArrowUp } from "lucide-react"
import type { TableSortButtonProps } from "../types/columns"

const sortIcons = { asc: ArrowUp, desc: ArrowDown }

export const TableSortButton: FC<TableSortButtonProps> = (props) => {
  const { children, direction, label, onClick } = props
  const SortIcon = direction ? sortIcons[direction] : ArrowDownUp

  return (
    <button
      type="button"
      aria-label={label}
      className="inline-flex max-w-full items-center gap-1 rounded-sm text-inherit hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
      onClick={onClick}
    >
      <span className="truncate">{children}</span>
      <SortIcon aria-hidden className="size-3.5 shrink-0" />
    </button>
  )
}
