import { useState } from "react"
import {
  createTable,
  getCoreRowModel,
  getSortedRowModel,
  type RowData,
  type TableOptionsResolved,
} from "@tanstack/react-table"
import type { UseTableOptions } from "../types"

/** 用 React 状态管理表格实例，支持调用方按需控制各项表格状态。 */
export const useTable = <TData extends RowData>(options: UseTableOptions<TData>) => {
  const [coreRowModel] = useState(() => getCoreRowModel<TData>())
  const [sortedRowModel] = useState(() => getSortedRowModel<TData>())
  const resolvedOptions: TableOptionsResolved<TData> = {
    state: {},
    onStateChange: () => {},
    renderFallbackValue: null,
    getSortedRowModel: sortedRowModel,
    ...options,
    getCoreRowModel: coreRowModel,
  }
  const [table] = useState(() => createTable(resolvedOptions))
  const [state, setState] = useState(() => table.initialState)

  table.setOptions({
    ...resolvedOptions,
    state: { ...state, ...options.state },
    onStateChange: (updater) => {
      setState(updater)
      options.onStateChange?.(updater)
    },
  })

  return table
}
