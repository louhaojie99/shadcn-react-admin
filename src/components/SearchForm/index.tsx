import { useRef, useState } from "react"
import type { CSSProperties, ReactElement, ReactNode } from "react"
import { useForm } from "react-hook-form"
import type {
  ControllerProps,
  ControllerRenderProps,
  DefaultValues,
  FieldPath,
  FieldValues,
} from "react-hook-form"
import { ChevronDown, RotateCcw, Search } from "lucide-react"
import { useSize } from "ahooks"
import { Button, Form, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui"
import { cn } from "@/utils/cn"
import { SearchFormControl } from "./SearchFormControl"

export type SearchFormItem<T extends FieldValues = FieldValues> = {
  /** 表单字段名。 */
  name: FieldPath<T>
  /** 表单项标签。 */
  label?: ReactNode
  /** 表单控件，支持标准 value/onChange 控件或字段渲染函数。 */
  children: ReactElement | ((field: ControllerRenderProps<T>) => ReactElement)
  /** 固定布局下宽屏时占据的栅格数（1 至 24），默认 8。 */
  colSpan?: number
  /** 表单字段校验规则。 */
  rules?: ControllerProps<T>["rules"]
}

export type SearchFormProps<T extends FieldValues = FieldValues> = {
  /** 搜索表单项配置。 */
  items: ReadonlyArray<SearchFormItem<T>>
  /** 表单初始值及重置目标值。 */
  initialValues?: DefaultValues<T>
  /** 查询时调用，返回 Promise 时自动显示加载状态。 */
  onSearch: (values: T) => void | Promise<unknown>
  /** 表单重置后调用。 */
  onReset?: () => void
  /** 是否启用多余表单项的折叠。 */
  showCollapse?: boolean
  /** 固定数量折叠模式下保留的表单项数量，未设置时根据可用宽度显示首行。 */
  defaultVisibleItemCount?: number
  /** 自适应折叠模式计算列数时使用的字段宽度，单位为 CSS 像素，默认 224。 */
  minFieldWidth?: number
  /** 标签位置，默认放在控件上方。 */
  labelPosition?: "inline" | "top"
  /** 是否处于查询加载状态。 */
  loading?: boolean
  /** 是否禁用表单操作。 */
  disabled?: boolean
  /** 表单容器的自定义样式类。 */
  className?: string
}

export const SearchForm = <T extends FieldValues>(props: SearchFormProps<T>) => {
  const {
    items,
    initialValues,
    onSearch,
    onReset,
    showCollapse = false,
    defaultVisibleItemCount,
    minFieldWidth = 224,
    labelPosition = "top",
    loading = false,
    disabled = false,
    className,
  } = props

  const [expanded, setExpanded] = useState(false)
  const layoutRef = useRef<HTMLFieldSetElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const layoutSize = useSize(layoutRef)
  const actionsSize = useSize(actionsRef)
  const form = useForm<T>({ defaultValues: initialValues })
  const pending = loading || form.formState.isSubmitting
  const usesGrid = showCollapse && defaultVisibleItemCount === undefined
  const gap = 16
  const fieldWidth = Math.max(1, minFieldWidth)
  const layoutWidth = layoutSize?.width ?? 0
  const actionsWidth = actionsSize?.width ?? 0
  const columns = Math.max(1, Math.floor((layoutWidth + gap) / (fieldWidth + gap)))
  // 先为右侧操作区预留宽度，再计算剩余空间能容纳的字段数。
  const visibleCount = usesGrid
    ? Math.max(1, Math.floor((layoutWidth - actionsWidth) / (fieldWidth + gap)))
    : Math.max(0, Math.floor(defaultVisibleItemCount ?? 2))
  const collapsible = showCollapse && items.length > visibleCount
  const isExpanded = collapsible && expanded
  const inlineActions = usesGrid && !isExpanded
  const collapsed = collapsible && !isExpanded
  const gridColumns = isExpanded ? columns : Math.max(1, Math.min(visibleCount, items.length))
  const labelsOnTop = labelPosition === "top"

  return (
    <Form {...form}>
      <form
        noValidate
        aria-label="查询表单"
        className={cn("@container w-full min-w-0", className)}
        onSubmit={form.handleSubmit(onSearch, () => setExpanded(true))}
        onReset={(event) => {
          event.preventDefault()
          form.reset(initialValues ?? ({} as DefaultValues<T>))
          onReset?.()
        }}
      >
        <fieldset
          ref={usesGrid ? layoutRef : undefined}
          disabled={disabled || pending}
          style={
            usesGrid
              ? {
                  gridTemplateColumns: `repeat(${gridColumns}, minmax(0, 1fr))${inlineActions ? " auto" : ""}`,
                }
              : undefined
          }
          className={cn("min-w-0 items-start gap-4", usesGrid ? "grid" : "flex flex-wrap")}
        >
          {items.map((item, index) => {
            const span = Math.max(1, Math.min(24, Math.trunc(item.colSpan ?? 8)))
            return (
              <div
                key={item.name}
                style={
                  usesGrid
                    ? undefined
                    : ({
                        "--search-form-width": `calc((100% + 1rem) * ${span} / 24 - 1rem)`,
                      } as CSSProperties)
                }
                className={cn(
                  "@container/field min-w-0",
                  !usesGrid && "basis-full @4xl:basis-(--search-form-width)",
                  !usesGrid && span <= 12 && "@xl:basis-[calc((100%-1rem)/2)]",
                  collapsed && index >= visibleCount && "hidden",
                )}
              >
                <FormField
                  control={form.control}
                  name={item.name}
                  rules={item.rules}
                  render={({ field }) => (
                    <FormItem
                      className={cn(
                        "min-w-0 grid-cols-1 gap-x-2 gap-y-1.5",
                        !labelsOnTop &&
                          item.label != null &&
                          "@min-[13rem]/field:grid-cols-[5rem_minmax(0,1fr)]",
                      )}
                    >
                      {item.label != null && (
                        <FormLabel
                          className={cn(
                            "mb-0 min-w-0 gap-1 leading-5 font-normal text-muted-foreground",
                            !labelsOnTop &&
                              "@min-[13rem]/field:min-h-9 @min-[13rem]/field:justify-end @min-[13rem]/field:text-right",
                          )}
                        >
                          {item.rules?.required && (
                            <span aria-hidden="true" className="text-destructive">
                              *
                            </span>
                          )}
                          <span className="min-w-0 wrap-break-word">{item.label}</span>
                        </FormLabel>
                      )}
                      <div className="grid min-w-0 gap-1.5">
                        <div className="flex min-h-9 min-w-0 items-center *:min-w-0">
                          <SearchFormControl field={field} disabled={disabled || pending}>
                            {item.children}
                          </SearchFormControl>
                        </div>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
              </div>
            )
          })}
          <div
            ref={usesGrid ? actionsRef : undefined}
            className={cn(
              "ml-auto flex max-w-full flex-wrap items-center justify-end gap-2 self-start",
              usesGrid && "w-max max-w-none gap-1 @xl:gap-2",
              usesGrid &&
                (inlineActions
                  ? cn("-col-start-2 self-start", labelsOnTop && "mt-6.5")
                  : "col-span-full"),
              !usesGrid && labelsOnTop && "basis-full",
              !usesGrid && labelsOnTop && collapsed && "@4xl:mt-6.5 @4xl:basis-auto",
            )}
          >
            <Button
              type="submit"
              loading={pending}
              disabled={disabled}
              className={cn(
                usesGrid && "w-12 gap-1 px-2 @xl:w-20 @xl:gap-2 @xl:px-3",
                usesGrid && pending && "max-@xl:[&_svg]:hidden",
              )}
            >
              {!pending && <Search aria-hidden className={cn(usesGrid && "hidden @xl:block")} />}{" "}
              查询
            </Button>
            <Button
              type="reset"
              variant="outline"
              disabled={disabled || pending}
              className={cn("font-normal", usesGrid && "px-2 @xl:px-3")}
            >
              <RotateCcw aria-hidden className={cn(usesGrid && "hidden @xl:block")} /> 重置
            </Button>
            {(usesGrid || collapsible) && (
              <Button
                type="button"
                variant="link"
                className={cn("gap-1 px-0 font-normal", !collapsible && "invisible")}
                aria-expanded={isExpanded}
                onClick={() => setExpanded((current) => !current)}
              >
                {isExpanded ? "收起" : "展开"}
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "size-4 transition-transform motion-reduce:transition-none",
                    isExpanded && "rotate-180",
                  )}
                />
              </Button>
            )}
          </div>
        </fieldset>
      </form>
    </Form>
  )
}
