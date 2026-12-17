import type { Row, RowData } from "@tanstack/react-table"
import type { VirtualizerOptions } from "@tanstack/react-virtual"
import type { TableColumnLayouts } from "./columns"
import type { TableRowProps, TableVirtualization } from "./index"

export interface TableRowsProps<TData extends RowData> {
  /** 当前行模型。 */
  rows: readonly Row<TData>[]
  /** 已计算的列宽和固定位置。 */
  layouts?: TableColumnLayouts
}

export interface TableDataRowProps<TData extends RowData> extends TableRowProps {
  /** 当前行模型。 */
  row: Row<TData>
  /** 已计算的列宽和固定位置。 */
  layouts?: TableColumnLayouts
}

export interface TableVirtualRowsProps<TData extends RowData> extends TableRowsProps<TData> {
  /** 虚拟滚动配置。 */
  options: TableVirtualization
  /** 当前滚动容器。 */
  scrollElement: HTMLDivElement | null
  /** 占位行需要覆盖的可见列数。 */
  columnCount: number
  /** 数据行之前的表头行数，用于计算行序号。 */
  headerCount: number
}

export interface TableRowSpacerProps {
  /** 未渲染行的总高度。 */
  height: number
  /** 需要跨越的可见列数。 */
  columnCount: number
}

export type TableVirtualizerOptions = Omit<
  VirtualizerOptions<HTMLDivElement, HTMLTableRowElement>,
  "observeElementRect" | "observeElementOffset" | "scrollToFn" | "onChange"
>
