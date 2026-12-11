import { useRef, useState, type FC } from "react"
import { useControllableValue } from "ahooks"
import { CalendarDays } from "lucide-react"
import { cn } from "@/utils/cn"
import { Button } from "../Button"
import { Input, type InputProps } from "../Input"
import { Popover } from "../Popover"
import { PopoverAnchor } from "../Popover/PopoverAnchor"
import { PopoverTrigger } from "../Popover/PopoverTrigger"
import { DateCalendar } from "./DateCalendar"
import { dateFormat } from "./calendarDate"

export interface DatePickerProps extends Omit<
  InputProps,
  "type" | "value" | "defaultValue" | "onChange"
> {
  /** 当前日期，格式为 YYYY-MM-DD，空字符串表示未选择。 */
  value?: string
  /** 初始日期，格式为 YYYY-MM-DD。 */
  defaultValue?: string
  /** 手动输入、选择或清除日期后的值。 */
  onValueChange?: (value: string) => void
}

export const DatePicker: FC<DatePickerProps> = (props) => {
  const {
    className,
    min,
    max,
    step,
    value,
    defaultValue,
    onValueChange: _onValueChange,
    disabled,
    readOnly,
    onKeyDown,
    ...restProps
  } = props
  const [date, setDate] = useControllableValue<string>(props, {
    defaultValue: "",
    trigger: "onValueChange",
  })
  const anchorRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const canOpen = !disabled && !readOnly
  if (open && !canOpen) setOpen(false)

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen && (!canOpen || anchorRef.current?.querySelector("input")?.matches(":disabled")))
      return
    setOpen(nextOpen)
  }

  return (
    <Popover open={open && canOpen} onOpenChange={handleOpenChange}>
      <PopoverAnchor
        ref={anchorRef}
        data-slot="date-picker"
        className={cn("relative w-full min-w-0", className)}
      >
        <Input
          {...restProps}
          type="date"
          min={min}
          max={max}
          step={step}
          value={date ?? ""}
          disabled={disabled}
          readOnly={readOnly}
          className="appearance-none pr-10 tabular-nums [&::-webkit-calendar-picker-indicator]:hidden"
          onChange={(event) => setDate(event.currentTarget.value)}
          onKeyDown={(event) => {
            onKeyDown?.(event)
            if (!event.defaultPrevented && event.altKey && event.key === "ArrowDown" && canOpen) {
              event.preventDefault()
              handleOpenChange(true)
            }
          }}
        />
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            className="absolute inset-y-0 right-0.5 my-auto size-8 text-muted-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground"
            disabled={!canOpen}
            aria-label="打开日历"
          >
            <CalendarDays className="size-4" aria-hidden />
          </Button>
        </PopoverTrigger>
      </PopoverAnchor>
      <DateCalendar
        value={date ?? ""}
        min={min}
        max={max}
        step={step}
        stepBase={defaultValue ?? value}
        onSelect={(selected) => {
          setOpen(false)
          if (canOpen && !anchorRef.current?.querySelector("input")?.matches(":disabled")) {
            setDate(selected?.format(dateFormat) ?? "")
          }
        }}
      />
    </Popover>
  )
}
