import type { ComponentProps, ReactNode } from "react"
import type { RowData, Table, TableOptions } from "@tanstack/react-table"

export type UseTableOptions<TData extends RowData> = Omit<TableOptions<TData>, "getCoreRowModel">

export interface TableFeedbackProps {
  /** 正在加载数据。 */
  loading?: boolean
  /** 数据加载失败。 */
  failed?: boolean
  /** 加载提示。 */
  loadingText?: ReactNode
  /** 失败提示。 */
  errorText?: ReactNode
  /** 空数据提示。 */
  emptyText?: ReactNode
  /** 空数据时的补充说明。 */
  emptyDescription?: ReactNode
  /** 重新加载数据。 */
  onRetry?: () => void
}

export interface TableLoadingProps {
  /** 加载提示。 */
  text?: ReactNode
}

export interface TableEmptyProps {
  /** 空数据提示。 */
  text?: ReactNode
  /** 空数据时的补充说明。 */
  description?: ReactNode
}

export interface TableErrorProps {
  /** 失败提示。 */
  text?: ReactNode
  /** 外部提供的重试回调。 */
  onRetry?: () => void
}

export interface TableVirtualization {
  /** 滚动区域最大高度，支持 CSS 长度。 */
  maxHeight: number | string
  /** 估算的单行高度，单位为像素。 */
  estimateRowHeight?: number
  /** 视口两端额外渲染的行数。 */
  overscan?: number
}

interface TableElementProps extends ComponentProps<"table"> {
  /** 是否绘制完整边框，未传入时使用全局默认值。 */
  bordered?: boolean
  /** 滚动容器的原生属性。 */
  containerProps?: ComponentProps<"div">
}

interface TableStaticOptions {
  table?: never
  caption?: never
  footer?: never
  feedback?: never
  virtualize?: never
  columnSizing?: never
}

interface TableDataOptions<TData extends RowData> {
  /** 外部创建的 TanStack Table 实例。 */
  table: Table<TData>
  /** 表格说明。 */
  caption?: ReactNode
  /** 自定义表尾行。 */
  footer?: ReactNode
  /** 加载、失败和空数据提示，false 表示隐藏反馈。 */
  feedback?: TableFeedbackProps | false
  /** 启用列宽、列宽调整以及固定列。 */
  columnSizing?: boolean
  /** 虚拟滚动配置。 */
  virtualize?: TableVirtualization
  children?: never
}

export type TableProps<TData extends RowData = RowData> = TableElementProps &
  (TableStaticOptions | TableDataOptions<TData>)

export type TableBodyProps = ComponentProps<"tbody">
export type TableCaptionProps = ComponentProps<"caption">
export type TableCellProps = ComponentProps<"td">
export type TableFooterProps = ComponentProps<"tfoot">
export type TableHeadProps = ComponentProps<"th">
export type TableHeaderProps = ComponentProps<"thead">
export type TableRowProps = ComponentProps<"tr">
