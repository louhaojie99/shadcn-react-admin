import { useCallback, useState, type Ref } from "react"
import { useSize } from "ahooks"
import { setTableContainerRef } from "./helper"

/** 同步外部容器引用，并按需跟踪当前滚动节点的宽度。 */
export const useTableContainer = (
  externalRef: Ref<HTMLDivElement> | undefined,
  tracked: boolean,
) => {
  const [element, setElement] = useState<HTMLDivElement | null>(null)
  const ref = useCallback(
    (node: HTMLDivElement | null) => {
      const cleanup = setTableContainerRef(externalRef, node)
      if (tracked) setElement(node)

      if (typeof cleanup === "function") {
        return () => {
          if (tracked) setElement(null)
          cleanup()
        }
      }
    },
    [externalRef, tracked],
  )
  const scrollElement = tracked ? element : null
  const width = useSize(scrollElement)?.width

  return { ref, scrollElement, width }
}
