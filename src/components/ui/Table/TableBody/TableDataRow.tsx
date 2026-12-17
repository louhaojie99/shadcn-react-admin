import { flexRender, type RowData } from "@tanstack/react-table"
import { cn } from "@/utils/cn"
import { TableCell } from "../TableCell"
import { TableRow } from "../TableRow"
import type { TableDataRowProps } from "../types/rows"

export const TableDataRow = <TData extends RowData>(props: TableDataRowProps<TData>) => {
  const { row, layouts, ...restProps } = props

  return (
    <TableRow
      className="group"
      data-state={row.getIsSelected() ? "selected" : undefined}
      {...restProps}
    >
      {row.getVisibleCells().map((cell) => {
        const pinningStyle = layouts?.get(cell.column.id)?.pinningStyle

        return (
          <TableCell
            key={cell.id}
            className={cn(
              "whitespace-normal wrap-anywhere",
              pinningStyle &&
                "z-10 bg-background group-hover:bg-muted group-data-[state=selected]:bg-muted",
              cell.column.columnDef.meta?.cellClassName,
            )}
            style={pinningStyle}
          >
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </TableCell>
        )
      })}
    </TableRow>
  )
}
