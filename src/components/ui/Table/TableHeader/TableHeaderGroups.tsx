import type { RowData } from "@tanstack/react-table"
import { TableRow } from "../TableRow"
import type { TableHeaderGroupsProps } from "../types/columns"
import { TableHeader } from "./index"
import { TableColumnHeader } from "./TableColumnHeader"

export const TableHeaderGroups = <TData extends RowData>(props: TableHeaderGroupsProps<TData>) => {
  const { groups, layouts, stickyHeader } = props

  return (
    <TableHeader className={stickyHeader ? "sticky top-0 z-20 bg-background" : undefined}>
      {groups.map((group) => (
        <TableRow key={group.id}>
          {group.headers.map((header) => (
            <TableColumnHeader
              key={header.id}
              header={header}
              layout={layouts?.get(header.column.id)}
              stickyHeader={stickyHeader}
            />
          ))}
        </TableRow>
      ))}
    </TableHeader>
  )
}
