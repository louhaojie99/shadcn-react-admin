import type { Ref } from "react"

/** 将滚动容器同步给调用方传入的引用。 */
export const setTableContainerRef = (
  ref: Ref<HTMLDivElement> | undefined,
  element: HTMLDivElement | null,
) => {
  if (typeof ref === "function") return ref(element)
  if (ref) ref.current = element
}
