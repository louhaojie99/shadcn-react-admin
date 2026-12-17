import type { KeyboardEvent } from "react"
import { defaultColumnSizing, type Header, type RowData } from "@tanstack/react-table"
import type { TableHeadProps } from "../types"
import type { TableResizeHandleProps } from "../types/columns"
import { COLUMN_RESIZE_STEP, COLUMN_SORT_LABELS } from "./constants"

/** 将鼠标、触摸和键盘操作转交给 TanStack 的列宽状态。 */
const useTableColumnResize = <TData extends RowData>(
  header: Header<TData, unknown>,
  label: string,
  enabled: boolean,
): TableResizeHandleProps | undefined => {
  const { column } = header
  if (!enabled || !column.getCanResize()) return undefined

  const { table } = header.getContext()
  const { minSize = defaultColumnSizing.minSize, maxSize = defaultColumnSizing.maxSize } =
    column.columnDef
  const direction = table.options.columnResizeDirection === "rtl" ? -1 : 1
  const resizing = column.getIsResizing()
  const size = column.getSize()
  const drag = header.getResizeHandler()
  const delta = table.getState().columnSizingInfo.deltaOffset ?? 0
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return

    event.preventDefault()
    const step = (event.key === "ArrowRight" ? COLUMN_RESIZE_STEP : -COLUMN_RESIZE_STEP) * direction
    table.setColumnSizing((current) => {
      const width = Math.min(maxSize, Math.max(minSize, (current[column.id] ?? size) + step))

      return { ...current, [column.id]: width }
    })
  }

  return {
    "aria-label": `调整${label}列宽`,
    "aria-valuemin": minSize,
    "aria-valuemax": maxSize,
    "aria-valuenow": size,
    "data-resizing": resizing,
    style:
      resizing && table.options.columnResizeMode === "onEnd"
        ? { translate: `${delta * direction}px` }
        : undefined,
    onMouseDown: drag,
    onTouchStart: drag,
    onDoubleClick: column.resetSize,
    onKeyDown,
  }
}

/** 为叶子表头提供排序和列宽控件的状态与事件。 */
export const useTableColumnControls = <TData extends RowData>(
  header: Header<TData, unknown>,
  sized: boolean,
) => {
  const { column } = header
  const leaf = !header.subHeaders.length && !header.isPlaceholder
  const canSort = leaf && column.getCanSort()
  const direction = canSort && column.getIsSorted()
  const definition = column.columnDef.header
  const label =
    column.columnDef.meta?.label ?? (typeof definition === "string" ? definition : column.id)
  const resize = useTableColumnResize(header, label, sized && leaf)
  const ariaSort: TableHeadProps["aria-sort"] = direction === "asc" ? "ascending" : "descending"

  return {
    leaf,
    ariaSort: direction && column.getSortIndex() === 0 ? ariaSort : undefined,
    sort: canSort
      ? {
          direction,
          label: `${label}，${COLUMN_SORT_LABELS[column.getNextSortingOrder() || "clear"]}`,
          onClick: column.getToggleSortingHandler(),
        }
      : undefined,
    resize,
  }
}
