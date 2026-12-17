import type { ComponentProps, CSSProperties, ReactNode } from "react"
import type { Header, HeaderGroup, RowData } from "@tanstack/react-table"

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends RowData, TValue> {
    /** 排序和调整列宽时使用的可访问名称。 */
    label?: string
    /** 此列的表头样式。 */
    headerClassName?: string
    /** 此列的数据单元格样式。 */
    cellClassName?: string
  }
}

export interface TableColumnLayout {
  /** 列标识。 */
  id: string
  /** 当前列宽。 */
  width: number
  /** 固定列的偏移样式。 */
  pinningStyle?: CSSProperties
}

export type TableColumnLayouts = ReadonlyMap<string, TableColumnLayout>

export interface TableColumnHeaderProps<TData extends RowData> {
  /** 当前表头模型。 */
  header: Header<TData, unknown>
  /** 已计算的列宽和固定位置。 */
  layout?: TableColumnLayout
  /** 是否固定纵向滚动区域的表头。 */
  stickyHeader: boolean
}

export interface TableHeaderGroupsProps<TData extends RowData> {
  /** 表头分组。 */
  groups: readonly HeaderGroup<TData>[]
  /** 参与列宽和固定位置计算的列。 */
  layouts?: TableColumnLayouts
  /** 是否固定纵向滚动区域的表头。 */
  stickyHeader: boolean
}

export interface TableSortButtonProps {
  /** 表头内容。 */
  children: ReactNode
  /** 当前排序状态。 */
  direction: false | "asc" | "desc"
  /** 排序按钮的可访问名称。 */
  label: string
  /** 由表格实例提供的排序处理器。 */
  onClick: ComponentProps<"button">["onClick"]
}

export type TableResizeHandleProps = ComponentProps<"div"> & {
  /** 当前列是否正在调整宽度。 */
  "data-resizing": boolean
}
