import type { RowData } from "@tanstack/react-table"
import { cn } from "@/utils/cn"
import { useTableView } from "./hooks/useTableView"
import { TableDataRows } from "./TableBody/TableDataRows"
import { TableVirtualRows } from "./TableBody/TableVirtualRows"
import { TableCaption } from "./TableCaption"
import { TableFeedback } from "./TableFeedback"
import { TableFooter } from "./TableFooter"
import { TableHeaderGroups } from "./TableHeader/TableHeaderGroups"
import type { TableProps } from "./types"

export type { TableProps } from "./types"

export const Table = <TData extends RowData>(props: TableProps<TData>) => {
  const {
    className,
    bordered,
    containerProps,
    table,
    caption,
    footer,
    children,
    feedback,
    virtualize,
    columnSizing,
    style,
    ...restProps
  } = props
  const {
    container,
    layout,
    rows,
    groups,
    loading,
    rowCount,
    statusVisible,
    feedbackOptions,
    bordered: showBorders,
    visibleColumnCount,
  } = useTableView({ table, bordered, containerProps, feedback, virtualize, columnSizing, footer })

  return (
    <>
      <div
        {...containerProps}
        ref={container.ref}
        data-slot="table-container"
        style={{ maxHeight: virtualize?.maxHeight, ...containerProps?.style }}
        className={cn(
          "relative w-full overflow-auto",
          showBorders && "border-x",
          containerProps?.className,
        )}
      >
        <table
          data-slot="table"
          aria-busy={loading || undefined}
          aria-rowcount={rowCount}
          style={{ width: layout?.width, ...style }}
          className={cn(
            "w-full caption-bottom text-sm",
            columnSizing && "table-fixed",
            // 边框画在单元格上，随 sticky 单元格一起绘制；相邻格共享一条分隔线。
            showBorders &&
              "border-separate border-spacing-0 [&>*>tr>*]:border-b [&>*>tr>*:not(:first-child)]:border-l [&>thead>tr:first-child>*]:border-t [&>tbody:first-child>tr:first-child>*]:border-t",
            className,
          )}
          {...restProps}
        >
          {table ? (
            <>
              {caption != null && <TableCaption>{caption}</TableCaption>}
              {layout && (
                <colgroup>
                  {Array.from(layout.layouts.values(), ({ id, width }) => (
                    <col key={id} style={{ width }} />
                  ))}
                </colgroup>
              )}
              <TableHeaderGroups
                groups={groups}
                layouts={layout?.layouts}
                stickyHeader={Boolean(virtualize)}
              />
              {virtualize ? (
                <TableVirtualRows
                  rows={rows}
                  layouts={layout?.layouts}
                  options={virtualize}
                  scrollElement={container.scrollElement}
                  columnCount={visibleColumnCount}
                  headerCount={groups.length}
                />
              ) : (
                <TableDataRows rows={rows} layouts={layout?.layouts} />
              )}
              {footer != null && <TableFooter>{footer}</TableFooter>}
            </>
          ) : (
            children
          )}
        </table>
      </div>
      {statusVisible && <TableFeedback {...feedbackOptions} />}
    </>
  )
}
