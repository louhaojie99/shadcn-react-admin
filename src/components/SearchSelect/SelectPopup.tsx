import { useId, useRef, useState } from "react"
import type { KeyboardEvent, ReactNode } from "react"
import { Check, ChevronDown, Search, X } from "lucide-react"
import { Button, Input, Popover, PopoverContent, PopoverTrigger, Spin } from "@/components/ui"
import { cn } from "@/utils/cn"
import type { SearchSelectOption, SearchSelectValue, SelectTriggerProps } from "./types"

export interface SelectPopupProps<T extends SearchSelectValue> extends SelectTriggerProps {
  /** 用于选中值回显的完整选项。 */
  options: ReadonlyArray<SearchSelectOption<T>>
  /** 当前可见分类的选项，默认使用完整选项。 */
  visibleOptions?: ReadonlyArray<SearchSelectOption<T>>
  /** 当前选中的值列表。 */
  selectedValues: readonly T[]
  /** 是否允许同时选择多项。 */
  multiple?: boolean
  /** 选中值列表变化时调用。 */
  onValuesChange: (values: T[]) => void
  /** 下拉搜索栏上方的内容。 */
  header?: ReactNode
}

export const SelectPopup = <T extends SearchSelectValue>(props: SelectPopupProps<T>) => {
  const {
    options,
    visibleOptions = options,
    selectedValues,
    multiple = false,
    onValuesChange,
    header,
    placeholder = "请选择",
    searchPlaceholder = "搜索选项",
    emptyText = "暂无匹配选项",
    showSearch = true,
    allowClear = false,
    loading = false,
    disabled = false,
    className,
    style,
    onKeyDown,
    ...restProps
  } = props

  const listId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeValue, setActiveValue] = useState<T>()
  const searchTerm = query.trim().toLocaleLowerCase()
  const filteredOptions = visibleOptions.filter((option) =>
    option.label.toLocaleLowerCase().includes(searchTerm),
  )
  const enabledOptions = filteredOptions.filter((option) => !option.disabled)
  const activeOption =
    enabledOptions.find((option) => option.value === activeValue) ??
    enabledOptions.find((option) => selectedValues.includes(option.value)) ??
    enabledOptions[0]
  const selectedLabels = selectedValues.map(
    (value) => options.find((option) => option.value === value)?.label ?? String(value),
  )
  const canClear = allowClear && selectedValues.length > 0 && !disabled
  const getOptionId = (value: T) => `${listId}-${typeof value}-${encodeURIComponent(value)}`

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    setQuery("")
    setActiveValue(undefined)
  }

  const handleSelect = (option: SearchSelectOption<T>) => {
    if (option.disabled) return

    if (multiple) {
      const nextValues = selectedValues.includes(option.value)
        ? selectedValues.filter((value) => value !== option.value)
        : [...selectedValues, option.value]
      onValuesChange(nextValues)
    } else {
      onValuesChange([option.value])
      handleOpenChange(false)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.nativeEvent.isComposing) return

    if (event.key === "Enter" || (!showSearch && event.key === " ")) {
      event.preventDefault()
      if (activeOption) handleSelect(activeOption)
      return
    }

    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return

    event.preventDefault()
    const index = activeOption ? enabledOptions.indexOf(activeOption) : -1
    const nextIndex = event.key === "ArrowDown" ? index + 1 : index - 1
    const nextOption = enabledOptions[Math.max(0, Math.min(nextIndex, enabledOptions.length - 1))]
    if (nextOption) {
      setActiveValue(nextOption.value)
      document.getElementById(getOptionId(nextOption.value))?.scrollIntoView({ block: "nearest" })
    }
  }

  return (
    <div
      data-slot="search-select"
      className={cn("relative w-full min-w-0", className)}
      style={style}
    >
      <Popover open={open && !disabled} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild ref={triggerRef}>
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            className="h-auto min-h-9 w-full justify-between gap-2 border-input bg-transparent px-3 py-1.5 text-left font-normal hover:bg-transparent hover:text-foreground"
            {...restProps}
            onKeyDown={(event) => {
              onKeyDown?.(event)
              if (
                !event.defaultPrevented &&
                (event.key === "ArrowDown" || event.key === "ArrowUp")
              ) {
                event.preventDefault()
                handleOpenChange(true)
              }
            }}
          >
            <span
              className={cn(
                "min-w-0 flex-1",
                canClear && "mr-6",
                !selectedLabels.length && "text-muted-foreground",
              )}
            >
              {multiple && selectedLabels.length ? (
                <span className="flex flex-wrap gap-1">
                  {selectedLabels.map((label, index) => (
                    <span
                      key={getOptionId(selectedValues[index])}
                      className="max-w-full truncate rounded bg-accent px-1.5 py-0.5 text-xs font-medium text-accent-foreground"
                    >
                      {label}
                    </span>
                  ))}
                </span>
              ) : (
                <span className="block truncate">{selectedLabels[0] ?? placeholder}</span>
              )}
            </span>
            <ChevronDown className="size-4 text-muted-foreground" aria-hidden />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          sideOffset={6}
          showArrow={false}
          aria-label="选择选项"
          className="flex max-h-(--radix-popover-content-available-height) w-(--radix-popover-trigger-width) max-w-(--radix-popover-content-available-width) flex-col gap-0 overflow-hidden p-0"
          onOpenAutoFocus={(event) => {
            event.preventDefault()
            if (showSearch) searchRef.current?.focus()
            else listRef.current?.focus()
          }}
        >
          {header}
          {showSearch && (
            <div className="flex shrink-0 items-center gap-2 border-b px-3 text-muted-foreground focus-within:bg-muted/50">
              <Search className="size-4 shrink-0" aria-hidden />
              <Input
                ref={searchRef}
                role="combobox"
                aria-label={searchPlaceholder}
                aria-autocomplete="list"
                aria-expanded={true}
                aria-controls={listId}
                aria-activedescendant={activeOption ? getOptionId(activeOption.value) : undefined}
                autoComplete="off"
                placeholder={searchPlaceholder}
                value={query}
                className="h-10 rounded-none border-0 px-0 shadow-none focus-visible:ring-0 dark:bg-transparent"
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActiveValue(undefined)
                  if (listRef.current) listRef.current.scrollTop = 0
                }}
                onKeyDown={handleKeyDown}
              />
            </div>
          )}
          <div
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label="选项列表"
            aria-multiselectable={multiple || undefined}
            aria-busy={loading}
            aria-activedescendant={
              !showSearch && activeOption ? getOptionId(activeOption.value) : undefined
            }
            tabIndex={showSearch ? -1 : 0}
            className="max-h-64 min-h-0 overflow-y-auto p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset"
            onKeyDown={handleKeyDown}
          >
            {loading && (
              <div
                role="status"
                className="flex items-center justify-center gap-2 py-3 text-sm text-muted-foreground"
              >
                <Spin /> 正在加载
              </div>
            )}
            {filteredOptions.map((option) => {
              const selected = selectedValues.includes(option.value)
              const active = activeOption?.value === option.value
              return (
                <div
                  id={getOptionId(option.value)}
                  key={getOptionId(option.value)}
                  role="option"
                  aria-selected={selected}
                  aria-disabled={option.disabled || undefined}
                  className={cn(
                    "flex min-h-9 cursor-default items-center justify-between gap-2 rounded-sm px-2 py-1.5 text-sm select-none",
                    (selected || active) && "bg-accent text-accent-foreground",
                    selected && active && "ring-1 ring-accent-foreground/30 ring-inset",
                    option.disabled && "cursor-not-allowed opacity-50",
                  )}
                  onPointerMove={() => {
                    if (!option.disabled) setActiveValue(option.value)
                  }}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => handleSelect(option)}
                >
                  <span className="min-w-0 wrap-break-word">{option.label}</span>
                  {selected && <Check className="size-4 shrink-0 text-current" aria-hidden />}
                </div>
              )
            })}
            {!loading && !filteredOptions.length && (
              <p role="status" className="py-4 text-center text-sm text-muted-foreground">
                {emptyText}
              </p>
            )}
          </div>
        </PopoverContent>
      </Popover>
      {canClear && (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label="清空选择"
          className="absolute top-1/2 right-8 -translate-y-1/2 text-muted-foreground"
          onClick={() => {
            triggerRef.current?.focus()
            onValuesChange([])
          }}
        >
          <X aria-hidden />
        </Button>
      )}
    </div>
  )
}
