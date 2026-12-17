import { useState, type FocusEventHandler } from "react"

/** 保留含键盘焦点的行，焦点离开表体后释放。 */
export const useTableRowFocus = (indexes: ReadonlyMap<string, number>) => {
  const [focusedId, setFocusedId] = useState<string>()

  const onFocus: FocusEventHandler<HTMLTableSectionElement> = (event) => {
    const row = event.target.closest("tr[data-table-row-id]")
    if (row?.parentElement !== event.currentTarget) return

    setFocusedId(row.getAttribute("data-table-row-id") ?? undefined)
  }

  const onBlur: FocusEventHandler<HTMLTableSectionElement> = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocusedId(undefined)
  }

  return {
    focusedIndex: focusedId === undefined ? -1 : (indexes.get(focusedId) ?? -1),
    onFocus,
    onBlur,
  }
}
