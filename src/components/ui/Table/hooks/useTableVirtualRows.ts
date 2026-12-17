import { useCallback, useEffect, useMemo } from "react"
import type { RowData } from "@tanstack/react-table"
import { defaultRangeExtractor } from "@tanstack/react-virtual"
import type { TableVirtualRowsProps } from "../types/rows"
import { DEFAULT_OVERSCAN, DEFAULT_ROW_HEIGHT } from "./constants"
import { useTableRowFocus } from "./useTableRowFocus"
import { useTableVirtualizer } from "./useTableVirtualizer"

/** 将虚拟范围转换为渲染行与间隔，并按行标识复用测量结果。 */
export const useTableVirtualRows = <TData extends RowData>(props: TableVirtualRowsProps<TData>) => {
  const { rows, options, scrollElement, headerCount } = props
  const estimate = options.estimateRowHeight ?? DEFAULT_ROW_HEIGHT
  const overscan = options.overscan ?? DEFAULT_OVERSCAN
  const { getItemKey, indexes } = useMemo(() => {
    const keys = rows.map((row) => row.id)

    return {
      getItemKey: (index: number) => keys[index],
      indexes: new Map(keys.map((key, index) => [key, index])),
    }
  }, [rows])
  const { focusedIndex, onFocus, onBlur } = useTableRowFocus(indexes)
  const rangeExtractor = useCallback(
    (range: Parameters<typeof defaultRangeExtractor>[0]) => {
      const indexes = defaultRangeExtractor(range)
      if (focusedIndex < 0 || focusedIndex >= range.count || indexes.includes(focusedIndex))
        return indexes

      return [...indexes, focusedIndex].sort((first, second) => first - second)
    },
    [focusedIndex],
  )
  const virtualizer = useTableVirtualizer({
    count: rows.length,
    getScrollElement: () => scrollElement,
    estimateSize: () => (Number.isFinite(estimate) && estimate > 0 ? estimate : DEFAULT_ROW_HEIGHT),
    getItemKey,
    rangeExtractor,
    overscan: Number.isFinite(overscan) && overscan >= 0 ? Math.floor(overscan) : DEFAULT_OVERSCAN,
  })

  // 节点或估算值变更后重新测量，普通数据更新仍按行标识复用尺寸。
  useEffect(() => {
    virtualizer.measure()
    virtualizer.elementsCache.forEach((element) => virtualizer.measureElement(element))
  }, [estimate, scrollElement, virtualizer])

  const items = virtualizer.getVirtualItems()
  const visibleRows = items.flatMap((item, position) => {
    const row = rows[item.index]
    if (!row) return []

    return [
      {
        row,
        index: item.index,
        ariaRowIndex: headerCount + item.index + 1,
        gapBefore: item.start - (items[position - 1]?.end ?? 0),
      },
    ]
  })

  return {
    visibleRows,
    footerGap: virtualizer.getTotalSize() - (items.at(-1)?.end ?? 0),
    measureRow: virtualizer.measureElement,
    onFocus,
    onBlur,
  }
}
