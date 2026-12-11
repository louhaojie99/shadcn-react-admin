import { useRef } from "react"
import type { ReactElement, ReactNode } from "react"
import { useForm } from "react-hook-form"
import type {
  ControllerProps,
  ControllerRenderProps,
  DefaultValues,
  FieldPath,
  FieldValues,
} from "react-hook-form"
import { ChevronDown, RotateCcw, Search } from "lucide-react"
import { useSize, useBoolean } from "ahooks"
import { Button, Form, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui"
import type { Awaitable } from "@/types"
import { cn } from "@/utils/cn"

export type SearchFormItem<T extends FieldValues = FieldValues> = {
  /** 表单字段名。 */
  name: FieldPath<T>
  /** 表单项标签。 */
  label?: ReactNode
  /** 渲染由 React Hook Form 管理的字段控件；在实际输入节点外组合 FormControl。 */
  render: (field: ControllerRenderProps<T>, disabled: boolean) => ReactElement
  /** 表单字段校验规则。 */
  rules?: ControllerProps<T>["rules"]
}

export type SearchFormProps<T extends FieldValues = FieldValues> = {
  /** 搜索表单项配置。 */
  items: ReadonlyArray<SearchFormItem<T>>
  /** 表单初始值及重置目标值。 */
  initialValues: DefaultValues<T>
  /** 查询时调用，返回 Promise 时自动显示加载状态。 */
  onSearch: (values: T) => Awaitable<void>
  /** 表单重置后调用。 */
  onReset?: () => void
  /** 是否启用多余表单项的折叠。 */
  showCollapse?: boolean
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
    minFieldWidth = 224,
    labelPosition = "top",
    loading = false,
    disabled = false,
    className,
  } = props

  const [expanded, { setTrue: expand, toggle }] = useBoolean(false)
  const layoutRef = useRef<HTMLFieldSetElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const layoutSize = useSize(layoutRef)
  const actionsSize = useSize(actionsRef)
  const form = useForm<T>({ defaultValues: initialValues })
  const pending = loading || form.formState.isSubmitting
  const gap = 16
  const fieldWidth = Math.max(1, minFieldWidth)
  const layoutWidth = layoutSize?.width ?? 0
  const actionsWidth = actionsSize?.width ?? 0
  const columns = Math.max(1, Math.floor((layoutWidth + gap) / (fieldWidth + gap)))
  // 先为右侧操作区预留宽度，再计算剩余空间能容纳的字段数。
  const fieldsBesideActions = Math.floor((layoutWidth - actionsWidth) / (fieldWidth + gap))
  const visibleCount = fieldsBesideActions > 0 ? fieldsBesideActions : columns
  const collapsible = showCollapse && items.length > visibleCount
  const isExpanded = collapsible && expanded
  const inlineActions = showCollapse && !isExpanded && items.length > 0 && fieldsBesideActions > 0
  const collapsed = collapsible && !isExpanded
  const gridColumns =
    showCollapse && !isExpanded ? Math.max(1, Math.min(visibleCount, items.length)) : columns
  const labelsOnTop = labelPosition === "top"

  return (
    <Form {...form}>
      <form
        noValidate
        aria-label="查询表单"
        className={cn("@container w-full min-w-0", className)}
        onSubmit={form.handleSubmit(async (values) => {
          await onSearch(values)
        }, expand)}
        onReset={(event) => {
          event.preventDefault()
          form.reset(initialValues)
          onReset?.()
        }}
      >
        <fieldset
          ref={layoutRef}
          disabled={disabled || pending}
          style={{
            gridTemplateColumns: `repeat(${gridColumns}, minmax(0, 1fr))${inlineActions ? " auto" : ""}`,
          }}
          className="grid min-w-0 items-start gap-4"
        >
          {items.map((item, index) => (
            <div
              key={item.name}
              className={cn(
                "@container/field min-w-0",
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
                        {item.render(field, disabled || pending)}
                      </div>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
            </div>
          ))}
          <div
            ref={actionsRef}
            className={cn(
              "ml-auto flex w-max max-w-full flex-wrap items-center justify-end gap-1 self-start @xl:gap-2",
              inlineActions
                ? cn("-col-start-2 self-start", labelsOnTop && "mt-6.5")
                : "col-span-full",
            )}
          >
            <Button
              type="submit"
              loading={pending}
              disabled={disabled}
              className={cn(
                "w-12 gap-1 px-2 @xl:w-20 @xl:gap-2 @xl:px-3",
                pending && "max-@xl:[&_svg]:hidden",
              )}
            >
              {!pending && <Search aria-hidden className="hidden @xl:block" />} 查询
            </Button>
            <Button
              type="reset"
              variant="outline"
              disabled={disabled || pending}
              className="px-2 font-normal @xl:px-3"
            >
              <RotateCcw aria-hidden className="hidden @xl:block" /> 重置
            </Button>
            {showCollapse && (
              <Button
                type="button"
                variant="link"
                className={cn("gap-1 px-0 font-normal", !collapsible && "invisible")}
                aria-expanded={isExpanded}
                onClick={toggle}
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
