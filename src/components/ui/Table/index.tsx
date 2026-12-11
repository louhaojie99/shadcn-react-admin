import { useContext } from "react"
import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/cn"
import { TableBorderContext } from "./context"

export interface TableProps extends ComponentProps<"table"> {
  /** 是否绘制完整边框，未传入时使用全局默认值。 */
  bordered?: boolean
  /** 横向滚动容器的原生属性。 */
  containerProps?: ComponentProps<"div">
}

export const Table: FC<TableProps> = (props) => {
  const { className, bordered, containerProps, ...restProps } = props
  const defaultBordered = useContext(TableBorderContext)
  const showBorders = bordered ?? defaultBordered

  return (
    <div
      {...containerProps}
      data-slot="table-container"
      className={cn(
        "relative w-full overflow-x-auto",
        showBorders && "border-x",
        containerProps?.className,
      )}
    >
      <table
        data-slot="table"
        className={cn(
          "w-full caption-bottom text-sm",
          // 边框画在单元格上，随 sticky 单元格一起绘制；相邻格共享一条分隔线。
          showBorders &&
            "border-separate border-spacing-0 [&>*>tr>*]:border-b [&>*>tr>*:where(:nth-child(n+3))]:border-l [&>*>tr>:first-child:not(:last-child)]:border-r [&>thead>tr:first-child>*]:border-t [&>tbody:first-child>tr:first-child>*]:border-t",
          className,
        )}
        {...restProps}
      />
    </div>
  )
}
