import {
  functionalUpdate,
  type OnChangeFn,
  type ColumnSizingState,
  type ColumnPinningState,
  type VisibilityState,
} from "@tanstack/react-table"
import { useLocalStorageState } from "ahooks"
import { getTaskColumnPinning, getTaskColumnSizing, getTaskColumnVisibility } from "../helper"
import { taskColumns } from "../taskColumns"

export const useTaskTablePreferences = () => {
  const [storedKeys, setStoredKeys] = useLocalStorageState<unknown>(
    "react-admin.example.visible-columns",
  )
  const [storedSizes, setStoredSizes] = useLocalStorageState<unknown>(
    "react-admin.example.column-widths",
  )
  const [storedPinning, setStoredPinning] = useLocalStorageState<unknown>(
    "react-admin.example.column-pinning",
  )

  const onColumnVisibilityChange: OnChangeFn<VisibilityState> = (updater) => {
    setStoredKeys((previous: unknown) => {
      const visibility = functionalUpdate(updater, getTaskColumnVisibility(previous))

      return taskColumns.filter(({ key }) => visibility[key] !== false).map(({ key }) => key)
    })
  }
  const onColumnSizingChange: OnChangeFn<ColumnSizingState> = (updater) => {
    setStoredSizes((previous: unknown) =>
      getTaskColumnSizing(functionalUpdate(updater, getTaskColumnSizing(previous))),
    )
  }
  const onColumnPinningChange: OnChangeFn<ColumnPinningState> = (updater) => {
    setStoredPinning((previous: unknown) =>
      getTaskColumnPinning(functionalUpdate(updater, getTaskColumnPinning(previous))),
    )
  }

  return {
    state: {
      columnVisibility: getTaskColumnVisibility(storedKeys),
      columnSizing: getTaskColumnSizing(storedSizes),
      columnPinning: getTaskColumnPinning(storedPinning),
    },
    onColumnVisibilityChange,
    onColumnSizingChange,
    onColumnPinningChange,
  }
}
