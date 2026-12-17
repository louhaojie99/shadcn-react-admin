import type { RowData } from "@tanstack/react-table"
import type { TableRowsProps } from "../types/rows"
import { TableBody } from "./index"
import { TableDataRow } from "./TableDataRow"

export const TableDataRows = <TData extends RowData>(props: TableRowsProps<TData>) => {
  const { rows, layouts } = props

  return (
    <TableBody>
      {rows.map((row) => (
        <TableDataRow key={row.id} row={row} layouts={layouts} />
      ))}
    </TableBody>
  )
}
