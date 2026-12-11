import { useId, useLayoutEffect, useRef, useState, type FC } from "react"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"
import type { Dayjs } from "dayjs"
import { cn } from "@/utils/cn"
import { Button } from "../Button"
import { PopoverContent } from "../Popover/PopoverContent"
import {
  clampCalendarDate,
  dateFormat,
  firstDate,
  getCalendarWeeks,
  getKeyboardDate,
  getToday,
  lastDate,
  matchesDateStep,
  parseCalendarDate,
} from "./calendarDate"

export type DateCalendarProps = {
  /** 当前日期的原生输入值。 */
  value: string
  /** 最早可选日期。 */
  min?: number | string
  /** 最晚可选日期。 */
  max?: number | string
  /** 日期步长，以天为单位。 */
  step?: number | string
  /** 未指定最早日期时用于计算步长的初始值。 */
  stepBase?: string
  /** 选择或清除日期时调用。 */
  onSelect: (date?: Dayjs) => void
}

const weekdays = ["日", "一", "二", "三", "四", "五", "六"]

const navigation = [
  { months: -12, label: "上一年", Icon: ChevronsLeft },
  { months: -1, label: "上个月", Icon: ChevronLeft },
  { months: 1, label: "下个月", Icon: ChevronRight },
  { months: 12, label: "下一年", Icon: ChevronsRight },
]

const footerButtonClassName = "h-7 px-2.5 hover:bg-foreground/6"

const CalendarPanel: FC<DateCalendarProps> = (props) => {
  const { value, min, max, step = 1, stepBase, onSelect } = props

  const today = getToday()
  const selectedDate = parseCalendarDate(value)
  const minDate = parseCalendarDate(min) ?? firstDate
  const maxDate = parseCalendarDate(max) ?? lastDate
  const hasRange = !minDate.isAfter(maxDate)
  const baseDate = parseCalendarDate(min) ?? parseCalendarDate(stepBase)
  const positionDate = (date: Dayjs) =>
    clampCalendarDate(date, minDate, hasRange ? maxDate : minDate)

  const monthId = useId()
  const gridRef = useRef<HTMLDivElement>(null)
  const activeDayRef = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)
  const [calendarDate, setCalendarDate] = useState(() => positionDate(selectedDate ?? today))
  const activeDate = positionDate(calendarDate)
  const month = activeDate.date(1)
  const weeks = getCalendarWeeks(month)
  const canSelect = (date: Dayjs) =>
    !date.isBefore(minDate) && !date.isAfter(maxDate) && matchesDateStep(date, step, baseDate)

  useLayoutEffect(() => {
    if (!moveFocus.current) return

    moveFocus.current = false
    activeDayRef.current?.focus()
  })

  useLayoutEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    // 浮层定位后可用高度会变化，确保已聚焦的日期仍出现在滚动区域内。
    const observer = new ResizeObserver(() => {
      const day = activeDayRef.current
      if (!day || day !== document.activeElement) return

      const gridRect = grid.getBoundingClientRect()
      const dayRect = day.getBoundingClientRect()
      const headerHeight = grid.querySelector("thead")?.offsetHeight ?? 0
      const top = dayRect.top - gridRect.top - headerHeight - 4
      const bottom = dayRect.bottom - gridRect.bottom + 4
      grid.scrollTop += Math.min(top, Math.max(0, bottom))
    })
    observer.observe(grid)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="flex min-h-0 flex-col">
      <div className="grid shrink-0 grid-cols-[auto_auto_minmax(0,1fr)_auto_auto] items-center gap-1 px-2 pt-2">
        <span
          id={monthId}
          aria-live="polite"
          aria-atomic="true"
          className="col-start-3 row-start-1 text-center text-sm font-semibold tabular-nums"
        >
          {month.format("YYYY年M月")}
        </span>
        {navigation.map(({ months, label, Icon }) => {
          const nextDate = positionDate(activeDate.add(months, "month"))
          const unavailable = nextDate.date(1).isSame(month)
          return (
            <Button
              key={label}
              type="button"
              variant={null}
              size="icon-xs"
              aria-label={label}
              aria-disabled={unavailable}
              className="size-8 text-muted-foreground not-aria-disabled:hover:bg-foreground/6 not-aria-disabled:hover:text-popover-foreground aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
              onClick={() => {
                if (!unavailable) setCalendarDate(nextDate)
              }}
            >
              <Icon className="size-4" aria-hidden />
            </Button>
          )
        })}
      </div>

      <div
        ref={gridRef}
        className="relative min-h-0 overflow-y-auto overscroll-contain px-2 pt-1 pb-1.5 scroll-pt-8"
      >
        <table
          role="grid"
          aria-labelledby={monthId}
          className="w-full table-fixed border-separate border-spacing-0.5 text-center"
        >
          <thead className="sticky top-0 z-10 bg-popover">
            <tr>
              {weekdays.map((day) => (
                <th
                  key={day}
                  scope="col"
                  aria-label={`星期${day}`}
                  className="h-7 text-xs font-medium text-muted-foreground"
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week, row) => (
              <tr key={row}>
                {week.map((date, column) => {
                  if (!date.isValid()) return <td key={column} />

                  const active = date.isSame(activeDate)
                  const selected = selectedDate?.isSame(date) ?? false
                  const current = date.isSame(today)
                  const inMonth = date.month() === month.month()
                  const available = canSelect(date)

                  return (
                    <td key={date.format(dateFormat)} aria-selected={selected} className="p-0">
                      <Button
                        ref={active ? activeDayRef : undefined}
                        type="button"
                        variant={null}
                        size="icon"
                        aria-label={date.format("YYYY年M月D日")}
                        aria-current={current ? "date" : undefined}
                        aria-disabled={!available || undefined}
                        data-calendar-active={active || undefined}
                        tabIndex={active ? 0 : -1}
                        className={cn(
                          "h-9 w-full scroll-my-1 p-0 font-normal tabular-nums focus-visible:ring-ring focus-visible:ring-inset",
                          selected &&
                            "bg-sidebar-accent font-semibold text-sidebar-accent-foreground",
                          !selected && available && "hover:bg-foreground/6",
                          !selected && !inMonth && "text-muted-foreground",
                          !selected &&
                            current &&
                            "relative after:absolute after:inset-x-0 after:bottom-1 after:mx-auto after:size-1 after:rounded-full after:bg-primary-emphasis after:content-['']",
                          !available && "cursor-not-allowed opacity-40",
                        )}
                        onClick={() => {
                          if (available) onSelect(date)
                        }}
                        onKeyDown={(event) => {
                          const next = getKeyboardDate(date, event.key, event.shiftKey)
                          if (!next) return

                          event.preventDefault()
                          const target = positionDate(next)
                          if (target.isSame(activeDate)) return

                          moveFocus.current = true
                          setCalendarDate(target)
                        }}
                      >
                        {date.date()}
                      </Button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-border/70 px-2 py-1">
        <Button
          type="button"
          variant={null}
          size="sm"
          disabled={!value}
          className={cn(footerButtonClassName, "text-muted-foreground")}
          onClick={() => onSelect()}
        >
          清除
        </Button>
        <Button
          type="button"
          variant={null}
          size="sm"
          disabled={!canSelect(today)}
          className={cn(footerButtonClassName, "text-primary-emphasis")}
          onClick={() => onSelect(today)}
        >
          今天
        </Button>
      </div>
    </div>
  )
}

export const DateCalendar: FC<DateCalendarProps> = (props) => {
  const contentRef = useRef<HTMLDivElement>(null)

  return (
    <PopoverContent
      ref={contentRef}
      align="start"
      sideOffset={6}
      collisionPadding={12}
      aria-label="选择日期"
      showArrow={false}
      className="flex max-h-(--radix-popover-content-available-height) w-80 max-w-(--radix-popover-content-available-width) flex-col overflow-hidden rounded-lg p-0 shadow-lg motion-reduce:animate-none"
      onOpenAutoFocus={(event) => {
        const activeDay =
          contentRef.current?.querySelector<HTMLButtonElement>("[data-calendar-active]")
        if (!activeDay) return

        event.preventDefault()
        activeDay.focus()
      }}
    >
      <CalendarPanel {...props} />
    </PopoverContent>
  )
}
