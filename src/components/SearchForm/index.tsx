import { useState } from "react"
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
  /** 宽屏时占据的栅格数（1 至 24），默认 8。 */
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
  /** 折叠时保留的表单项数量，默认 2。 */
  defaultVisibleItemCount?: number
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
    defaultVisibleItemCount = 2,
    loading = false,
    disabled = false,
    className,
  } = props

  const [expanded, setExpanded] = useState(false)
  const form = useForm<T>({ defaultValues: initialValues })
  const pending = loading || form.formState.isSubmitting
  const visibleCount = Math.max(0, Math.floor(defaultVisibleItemCount))
  const collapsible = showCollapse && items.length > visibleCount
  const collapsed = collapsible && !expanded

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
          disabled={disabled || pending}
          className="flex min-w-0 flex-wrap items-start gap-x-4 gap-y-4"
        >
          {items.map((item, index) => {
            const span = Math.max(1, Math.min(24, Math.trunc(item.colSpan ?? 8)))
            return (
              <div
                key={item.name}
                style={
                  {
                    "--search-form-width": `calc((100% + 1rem) * ${span} / 24 - 1rem)`,
                  } as CSSProperties
                }
                className={cn(
                  "@container/field min-w-0 basis-full @4xl:basis-(--search-form-width)",
                  span <= 12 && "@xl:basis-[calc((100%-1rem)/2)]",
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
                        item.label != null && "@min-[13rem]/field:grid-cols-[5rem_minmax(0,1fr)]",
                      )}
                    >
                      {item.label != null && (
                        <FormLabel className="mb-0 min-w-0 gap-1 leading-5 @min-[13rem]/field:min-h-9 @min-[13rem]/field:justify-end @min-[13rem]/field:text-right">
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
          <div className="ml-auto flex max-w-full flex-wrap items-center justify-end gap-2 self-start">
            <Button type="submit" loading={pending} disabled={disabled}>
              {!pending && <Search aria-hidden />} 查询
            </Button>
            <Button type="reset" variant="outline" disabled={disabled || pending}>
              <RotateCcw aria-hidden /> 重置
            </Button>
            {collapsible && (
              <Button
                type="button"
                variant="link"
                className="gap-1 px-0"
                aria-expanded={expanded}
                onClick={() => setExpanded((current) => !current)}
              >
                {expanded ? "收起" : "展开"}
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "size-4 transition-transform motion-reduce:transition-none",
                    expanded && "rotate-180",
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
