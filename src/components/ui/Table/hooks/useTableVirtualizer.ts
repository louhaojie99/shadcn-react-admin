import { useEffect, useLayoutEffect, useReducer, useState } from "react"
import {
  Virtualizer,
  elementScroll,
  observeElementOffset,
  observeElementRect,
} from "@tanstack/react-virtual"
import type { TableVirtualizerOptions } from "../types/rows"

/** 将表格滚动与行测量订阅绑定到 React 渲染。 */
export const useTableVirtualizer = (options: TableVirtualizerOptions) => {
  const [, render] = useReducer((version: number) => version + 1, 0)
  const resolvedOptions = {
    ...options,
    observeElementRect,
    observeElementOffset,
    scrollToFn: elementScroll,
    onChange: () => render(),
  }
  const [virtualizer] = useState(() => new Virtualizer(resolvedOptions))
  virtualizer.setOptions(resolvedOptions)

  useEffect(() => virtualizer._didMount(), [virtualizer])
  useLayoutEffect(() => virtualizer._willUpdate())

  return virtualizer
}
