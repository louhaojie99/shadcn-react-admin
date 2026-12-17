import type { FC } from "react"
import type { TableRowSpacerProps } from "../types/rows"

export const TableRowSpacer: FC<TableRowSpacerProps> = (props) => {
  const { height, columnCount } = props
  if (height <= 0 || columnCount === 0) return null

  return (
    <tr aria-hidden="true">
      <td colSpan={columnCount} className="border-0! p-0" style={{ height }} />
    </tr>
  )
}
