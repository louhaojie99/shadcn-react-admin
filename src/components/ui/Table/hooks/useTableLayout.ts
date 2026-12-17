import { useMemo } from "react"
import type { Column, RowData, Table } from "@tanstack/react-table"
import type { TableColumnLayout } from "../types/columns"
import { MIN_SCROLLABLE_COLUMN_WIDTH } from "./constants"

const emptyColumns: readonly never[] = []

const getColumnsWidth = <TData extends RowData>(columns: readonly Column<TData, unknown>[]) =>
  columns.reduce((width, column) => width + column.getSize(), 0)

/** 统一计算列宽与固定位置，避免按行重复计算偏移。 */
export const useTableLayout = <TData extends RowData>(
  table: Table<TData> | undefined,
  containerWidth: number | undefined,
) => {
  const left = table?.getLeftVisibleLeafColumns() ?? emptyColumns
  const center = table?.getCenterVisibleLeafColumns() ?? emptyColumns
  const right = table?.getRightVisibleLeafColumns() ?? emptyColumns
  const sizing = table?.getState().columnSizing

  return useMemo(() => {
    if (!sizing) return undefined

    const leftWidth = getColumnsWidth(left)
    const rightWidth = getColumnsWidth(right)
    const fits =
      containerWidth === undefined ||
      leftWidth + rightWidth + MIN_SCROLLABLE_COLUMN_WIDTH <= containerWidth
    const layouts = new Map<string, TableColumnLayout>()
    const addColumn = (column: Column<TData, unknown>, side?: "left" | "right", offset = 0) => {
      const pinningStyle =
        side && (fits || offset === 0) ? { position: "sticky" as const, [side]: offset } : undefined
      layouts.set(column.id, { id: column.id, width: column.getSize(), pinningStyle })
    }

    // 空间不足时保留两端列，额外固定列随表格滚动。
    let offset = 0
    for (const column of left) {
      addColumn(column, "left", offset)
      offset += column.getSize()
    }
    for (const column of center) addColumn(column)
    offset = rightWidth
    for (const column of right) {
      offset -= column.getSize()
      addColumn(column, "right", Math.max(0, offset))
    }

    return { layouts, width: leftWidth + getColumnsWidth(center) + rightWidth }
  }, [left, center, right, sizing, containerWidth])
}
