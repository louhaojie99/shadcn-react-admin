import type { FC } from "react"
import type { TableResizeHandleProps } from "../types/columns"

export const TableResizeHandle: FC<TableResizeHandleProps> = (props) => (
  <div
    role="separator"
    tabIndex={0}
    aria-orientation="vertical"
    className="absolute inset-y-0 inset-e-0 z-10 w-2 cursor-col-resize touch-none select-none hover:bg-primary/30 focus-visible:bg-primary/30 focus-visible:outline-2 focus-visible:outline-ring data-[resizing=true]:bg-primary/30"
    {...props}
  />
)
