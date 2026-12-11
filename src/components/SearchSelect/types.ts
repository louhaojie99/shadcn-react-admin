import type { ComponentProps } from "react"

/** 下拉选项的唯一值。 */
export type SearchSelectValue = string | number

export type SearchSelectOption<T extends SearchSelectValue = SearchSelectValue> = {
  /** 选项唯一值。 */
  value: T
  /** 选项显示文本，同时用于搜索。 */
  label: string
  /** 是否禁用该选项。 */
  disabled?: boolean
  /** 选项关联的原始数据。 */
  item?: unknown
}

export interface SelectTriggerProps extends Omit<
  ComponentProps<"button">,
  "children" | "type" | "value" | "defaultValue" | "onChange"
> {
  /** 未选择时显示的提示文案。 */
  placeholder?: string
  /** 搜索输入框的提示文案。 */
  searchPlaceholder?: string
  /** 是否显示搜索框。 */
  showSearch?: boolean
  /** 是否允许清空已选值。 */
  allowClear?: boolean
  /** 是否正在加载选项。 */
  loading?: boolean
  /** 无匹配选项时显示的文案。 */
  emptyText?: string
}

export type SearchSelectProps<T extends SearchSelectValue = SearchSelectValue> =
  SelectTriggerProps & {
    /** 可供选择的选项。 */
    options: ReadonlyArray<SearchSelectOption<T>>
  } & (
      | {
          /** 单选模式。 */
          mode?: "single"
          /** 当前选中值。 */
          value?: T
          /** 初始选中值。 */
          defaultValue?: T
          /** 选择或清空时调用。 */
          onChange?: (value: T | undefined) => void
        }
      | {
          /** 多选模式。 */
          mode: "multiple"
          /** 当前选中的值列表。 */
          value?: readonly T[]
          /** 初始选中的值列表。 */
          defaultValue?: readonly T[]
          /** 选择或清空时调用。 */
          onChange?: (value: T[]) => void
        }
    )
