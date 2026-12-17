import { useContext } from "react"
import type { RowData } from "@tanstack/react-table"
import { TableBorderContext } from "../context"
import type { TableProps } from "../types"
import { useTableContainer } from "./useTableContainer"
import { useTableLayout } from "./useTableLayout"

const emptyRows: readonly never[] = []

/** 将外部表格实例和反馈配置转换成视图数据。 */
export const useTableView = <TData extends RowData>(
  props: Pick<
    TableProps<TData>,
    "table" | "feedback" | "virtualize" | "columnSizing" | "bordered" | "containerProps" | "footer"
  >,
) => {
  const { table, feedback, virtualize, columnSizing, bordered, containerProps, footer } = props
  const defaultBordered = useContext(TableBorderContext)
  const container = useTableContainer(
    containerProps?.ref,
    Boolean(table && (virtualize || columnSizing)),
  )
  const layout = useTableLayout(columnSizing ? table : undefined, container.width)
  const feedbackOptions = feedback || undefined
  const loading = Boolean(feedbackOptions?.loading)
  const hideRows = loading || Boolean(feedbackOptions?.failed)
  const rows = hideRows ? emptyRows : (table?.getRowModel().rows ?? emptyRows)
  const groups = table?.getHeaderGroups() ?? emptyRows
  const statusVisible = Boolean(table && feedback !== false && (hideRows || !rows.length))

  return {
    container,
    layout,
    rows,
    groups,
    loading,
    feedbackOptions,
    statusVisible,
    bordered: bordered ?? defaultBordered,
    visibleColumnCount: table?.getVisibleLeafColumns().length ?? 0,
    rowCount: virtualize && table && footer == null ? groups.length + rows.length : undefined,
  }
}
