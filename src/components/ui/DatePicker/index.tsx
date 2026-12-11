import { useRef, useState, type FC } from "react"
import { CalendarDays } from "lucide-react"
import { cn } from "@/utils/cn"
import { Button } from "../Button"
import { Input, type InputProps } from "../Input"
import { Popover } from "../Popover"
import { PopoverAnchor } from "../Popover/PopoverAnchor"
import { PopoverTrigger } from "../Popover/PopoverTrigger"
import { DateCalendar } from "./DateCalendar"
import { dateFormat } from "./calendarDate"

export type DatePickerProps = Omit<InputProps, "type">

export const DatePicker: FC<DatePickerProps> = (props) => {
  const { className, min, max, step, value, defaultValue, disabled, readOnly, ...restProps } = props

  const anchorRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [openingField, setOpeningField] = useState<{ value: string; stepBase?: string }>()
  const canOpen = !disabled && !readOnly
  if (open && !canOpen) setOpen(false)

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      const input = anchorRef.current?.querySelector("input")
      if (!canOpen || !input || input.matches(":disabled")) return
      setOpeningField({ value: input.value, stepBase: input.getAttribute("value") ?? undefined })
    }
    setOpen(nextOpen)
  }

  const handleSelect = (nextValue: string) => {
    const input = anchorRef.current?.querySelector("input")
    setOpen(false)
    if (!input || input.matches(":disabled") || input.readOnly || input.value === nextValue) return

    // 走原生值设置器和输入事件，让 React 的 onChange 与表单字段一起更新。
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set
    setValue?.call(input, nextValue)
    input.dispatchEvent(new Event("input", { bubbles: true }))
    input.dispatchEvent(new Event("change", { bubbles: true }))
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
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          readOnly={readOnly}
          className="appearance-none pr-10 tabular-nums [&::-webkit-calendar-picker-indicator]:hidden"
          onKeyDown={(event) => {
            restProps.onKeyDown?.(event)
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
        value={String(value ?? openingField?.value ?? "")}
        min={min}
        max={max}
        step={step}
        stepBase={openingField?.stepBase}
        onSelect={(date) => handleSelect(date?.format(dateFormat) ?? "")}
      />
    </Popover>
  )
}
