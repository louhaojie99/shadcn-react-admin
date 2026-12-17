import { Fragment } from "react"
import type { RowData } from "@tanstack/react-table"
import { useTableVirtualRows } from "../hooks/useTableVirtualRows"
import type { TableVirtualRowsProps } from "../types/rows"
import { TableBody } from "./index"
import { TableDataRow } from "./TableDataRow"
import { TableRowSpacer } from "./TableRowSpacer"

export const TableVirtualRows = <TData extends RowData>(props: TableVirtualRowsProps<TData>) => {
  const { layouts, columnCount } = props
  const { visibleRows, footerGap, measureRow, onFocus, onBlur } = useTableVirtualRows(props)

  return (
    <TableBody onFocus={onFocus} onBlur={onBlur}>
      {visibleRows.map(({ row, index, ariaRowIndex, gapBefore }) => (
        <Fragment key={row.id}>
          <TableRowSpacer height={gapBefore} columnCount={columnCount} />
          <TableDataRow
            row={row}
            layouts={layouts}
            ref={measureRow}
            data-index={index}
            data-table-row-id={row.id}
            aria-rowindex={ariaRowIndex}
          />
        </Fragment>
      ))}
      <TableRowSpacer height={footerGap} columnCount={columnCount} />
    </TableBody>
  )
}
