import { useCallback, useRef, useState } from "react"
import type { KeyboardEvent, PointerEvent } from "react"

export const drawerMinWidth = 240
const WIDTH_STEP = 48

/** 管理抽屉的宽度、边缘拖拽和键盘调整。 */
export const useDrawerResize = (side: "left" | "right", maxWidth?: number) => {
  const contentRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ pointerId: number; x: number; width: number }>(null)
  const [width, setWidth] = useState<number>()
  const [size, setSize] = useState({ width: 0, max: 0 })
  const [resizing, setResizing] = useState(false)
  const direction = side === "left" ? 1 : -1
  const minWidth = Math.min(drawerMinWidth, size.max)

  const observeContent = useCallback(
    (content: HTMLDivElement | null) => {
      const view = content?.ownerDocument.defaultView
      if (!content || !view) return

      contentRef.current = content
      const measure = () => {
        const width = content.offsetWidth
        const max = Math.floor(
          maxWidth === undefined ? view.innerWidth * 0.9 : Math.min(maxWidth, view.innerWidth),
        )
        setSize((previous) =>
          previous.width === width && previous.max === max ? previous : { width, max },
        )
      }

      measure()
      const observer = new ResizeObserver(measure)
      observer.observe(content, { box: "border-box" })
      view.addEventListener("resize", measure)

      return () => {
        observer.disconnect()
        view.removeEventListener("resize", measure)
        contentRef.current = null
        dragRef.current = null
        setResizing(false)
      }
    },
    [maxWidth],
  )

  const resize = (nextWidth: number) => {
    setWidth(Math.min(size.max, Math.max(minWidth, nextWidth)))
  }

  const resizeBy = (delta: number) => {
    const content = contentRef.current
    if (content) resize(content.offsetWidth + delta)
  }

  const startResize = (event: PointerEvent<HTMLDivElement>) => {
    const content = contentRef.current
    if (!content || dragRef.current || !event.isPrimary || event.button !== 0) return

    event.preventDefault()
    event.currentTarget.focus()
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, width: content.offsetWidth }
    setResizing(true)
  }

  const dragResize = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (drag?.pointerId === event.pointerId) {
      resize(drag.width + (event.clientX - drag.x) * direction)
    }
  }

  const stopResize = (event: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return

    dragRef.current = null
    setResizing(false)
  }

  const resizeWithKeyboard = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case "ArrowLeft":
        resizeBy(-WIDTH_STEP * direction)
        break
      case "ArrowRight":
        resizeBy(WIDTH_STEP * direction)
        break
      case "Home":
        resize(minWidth)
        break
      case "End":
        resize(size.max)
        break
      default:
        return
    }
    event.preventDefault()
  }

  return {
    contentRef: observeContent,
    width,
    handleProps: {
      "aria-valuemin": minWidth,
      "aria-valuemax": size.max,
      "aria-valuenow": Math.min(size.max, Math.max(minWidth, size.width)),
      "data-resizing": resizing,
      onPointerDown: startResize,
      onPointerMove: dragResize,
      onLostPointerCapture: stopResize,
      onKeyDown: resizeWithKeyboard,
    },
  }
}
