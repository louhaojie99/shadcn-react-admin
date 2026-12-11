import { Tabs as Primitive } from "radix-ui"
import { useLayoutEffect, useRef, useState } from "react"
import type { FC, ComponentProps, ReactNode } from "react"
import { cn } from "@/utils/cn"

export interface TabsProps extends Omit<ComponentProps<typeof Primitive.Root>, "children"> {
  /** 标签页列表。 */
  items: ReadonlyArray<{
    /** 标签页的唯一值。 */
    value: string
    /** 标签显示内容。 */
    label: ReactNode
    /** 标签页对应的面板内容。 */
    content: ReactNode
    /** 是否禁用该标签页。 */
    disabled?: boolean
    /** 是否保留隐藏面板中的组件状态。 */
    keepMounted?: boolean
  }>
  /** 标签组的无障碍名称。 */
  label: string
  /** 标签外观，下划线模式适用于横向布局。 */
  variant?: "default" | "underline"
  /** 标签栏的样式类名。 */
  listClassName?: string
  /** 标签面板的样式类名。 */
  contentClassName?: string
}

type IndicatorPosition = { offset: number; width: number }

export const Tabs: FC<TabsProps> = (props) => {
  const {
    items,
    label,
    defaultValue,
    className,
    orientation = "horizontal",
    variant = "default",
    listClassName,
    contentClassName,
    ...restProps
  } = props
  const underline = variant === "underline" && orientation === "horizontal"
  const listRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState<IndicatorPosition>()

  useLayoutEffect(() => {
    const list = listRef.current
    if (!underline || !list) return

    const update = () => {
      const active = list.querySelector<HTMLElement>("[role=tab][data-state=active]")
      const nextPosition = active && { offset: active.offsetLeft, width: active.offsetWidth }

      setPosition((previous) => {
        if (!nextPosition) return undefined
        if (previous?.offset === nextPosition.offset && previous.width === nextPosition.width) {
          return previous
        }
        return nextPosition
      })
    }

    update()
    const resizeObserver = new ResizeObserver(update)
    const observeTriggers = () => {
      resizeObserver.disconnect()
      resizeObserver.observe(list)
      list.querySelectorAll<HTMLElement>("[role=tab]").forEach((tab) => resizeObserver.observe(tab))
    }
    observeTriggers()

    const mutationObserver = new MutationObserver((records) => {
      if (records.some((record) => record.type === "childList" && record.target === list)) {
        observeTriggers()
      }
      update()
    })
    mutationObserver.observe(list, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["data-state"],
    })

    return () => {
      mutationObserver.disconnect()
      resizeObserver.disconnect()
    }
  }, [underline])

  return (
    <Primitive.Root
      orientation={orientation}
      defaultValue={defaultValue ?? items.find((item) => !item.disabled)?.value}
      className={cn("flex gap-3", orientation === "horizontal" && "flex-col", className)}
      {...restProps}
    >
      <Primitive.List
        ref={listRef}
        aria-label={label}
        className={cn(
          "inline-flex w-fit rounded-lg bg-muted p-1",
          orientation === "vertical" && "flex-col",
          underline &&
            "relative w-full max-w-full gap-4 overflow-x-auto rounded-none border-b border-border bg-transparent p-0 sm:gap-6",
          listClassName,
        )}
      >
        {items.map((item) => (
          <Primitive.Trigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={cn(
              "rounded-md px-3 py-1 text-sm disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:shadow-sm",
              underline &&
                "min-h-10 shrink-0 rounded-none px-0 text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-[state=active]:bg-transparent data-[state=active]:text-primary-emphasis data-[state=active]:shadow-none",
            )}
          >
            {item.label}
          </Primitive.Trigger>
        ))}
        {underline && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-0.5 rounded-full bg-primary transition-[transform,width] duration-300 ease-out motion-reduce:transition-none"
            style={{
              width: position?.width ?? 0,
              transform: `translateX(${position?.offset ?? 0}px)`,
            }}
          />
        )}
      </Primitive.List>
      {items.map((item) => (
        <Primitive.Content
          key={item.value}
          value={item.value}
          forceMount={item.keepMounted ? true : undefined}
          className={cn(contentClassName, item.keepMounted && "data-[state=inactive]:hidden")}
        >
          {item.content}
        </Primitive.Content>
      ))}
    </Primitive.Root>
  )
}
