import { flexRender, type RowData } from "@tanstack/react-table"
import { cn } from "@/utils/cn"
import { useTableColumnControls } from "../hooks/useTableColumnControls"
import { TableHead } from "../TableHead"
import type { TableColumnHeaderProps } from "../types/columns"
import { TableResizeHandle } from "./TableResizeHandle"
import { TableSortButton } from "./TableSortButton"

export const TableColumnHeader = <TData extends RowData>(props: TableColumnHeaderProps<TData>) => {
  const { header, layout, stickyHeader } = props
  const { column, isPlaceholder } = header
  const { leaf, ariaSort, sort, resize } = useTableColumnControls(header, Boolean(layout))
  const content = isPlaceholder ? null : flexRender(column.columnDef.header, header.getContext())

  return (
    <TableHead
      className={cn(
        "whitespace-normal wrap-anywhere",
        layout && "relative",
        stickyHeader && "bg-background",
        layout?.pinningStyle && "z-10 bg-background",
        column.columnDef.meta?.headerClassName,
      )}
      style={layout?.pinningStyle}
      colSpan={header.colSpan}
      scope={leaf ? "col" : undefined}
      aria-hidden={isPlaceholder || undefined}
      aria-sort={ariaSort}
    >
      {sort ? <TableSortButton {...sort}>{content}</TableSortButton> : content}
      {resize && <TableResizeHandle {...resize} />}
    </TableHead>
  )
}
