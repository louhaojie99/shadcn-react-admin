import { useState } from "react"
import { RadioGroup } from "radix-ui"
import type { SearchSelectOption, SearchSelectValue } from "@/components/SearchSelect"
import { SelectPopup } from "@/components/SearchSelect/SelectPopup"
import type { SelectTriggerProps } from "@/components/SearchSelect/types"

export type TabsSelectOption<T extends SearchSelectValue = SearchSelectValue> = {
  /** 分类的唯一标识。 */
  tabKey: string
  /** 分类的显示名称。 */
  tabLabel: string
  /** 分类下的选项，各分类的选项值应全局唯一。 */
  tabOptions: ReadonlyArray<SearchSelectOption<T>>
}

export type TabsSelectValue<T extends SearchSelectValue = SearchSelectValue> = {
  /** 当前浏览的分类。 */
  activeTab: string
  /** 当前选择的选项，跨分类保留。 */
  selectValue?: T
}

export type TabsSelectMultipleValue<T extends SearchSelectValue = SearchSelectValue> = {
  /** 当前浏览的分类。 */
  activeTab: string
  /** 已选中的选项值列表，跨分类保留。 */
  selectValue: readonly T[]
}

export type TabsSelectProps<T extends SearchSelectValue = SearchSelectValue> =
  SelectTriggerProps & {
    /** 分类及其对应的选项。 */
    options: ReadonlyArray<TabsSelectOption<T>>
    /** 是否自动提供全部分类，已有 all 分类时直接使用。 */
    showAll?: boolean
    /** 全部分类的显示名称。 */
    allLabel?: string
  } & (
      | {
          /** 单选模式。 */
          mode?: "single"
          /** 当前分类和选中值。 */
          value?: TabsSelectValue<T>
          /** 初始分类和选中值。 */
          defaultValue?: TabsSelectValue<T>
          /** 切换分类或选择选项时调用。 */
          onChange?: (value: TabsSelectValue<T>) => void
        }
      | {
          /** 多选模式。 */
          mode: "multiple"
          /** 当前分类和选中值列表。 */
          value?: TabsSelectMultipleValue<T>
          /** 初始分类和选中值列表。 */
          defaultValue?: TabsSelectMultipleValue<T>
          /** 切换分类或选择选项时调用。 */
          onChange?: (value: TabsSelectMultipleValue<T>) => void
        }
    )

export const TabsSelect = <T extends SearchSelectValue>(props: TabsSelectProps<T>) => {
  const {
    options,
    mode,
    value,
    defaultValue,
    onChange,
    showAll = true,
    allLabel = "全部",
    ...restProps
  } = props

  const [innerValue, setInnerValue] = useState<
    TabsSelectValue<T> | TabsSelectMultipleValue<T> | undefined
  >(defaultValue)
  const controlled = "value" in props
  const currentValue = controlled ? value : innerValue
  const allOptions = Array.from(
    new Map(
      options.flatMap((tab) => tab.tabOptions.map((option) => [option.value, option] as const)),
    ).values(),
  )
  const tabs =
    showAll && !options.some((tab) => tab.tabKey === "all")
      ? [{ tabKey: "all", tabLabel: allLabel, tabOptions: allOptions }, ...options]
      : options
  const activeTab = tabs.find((tab) => tab.tabKey === currentValue?.activeTab) ?? tabs[0]
  const selection = currentValue?.selectValue
  const selectedValues: readonly T[] = Array.isArray(selection)
    ? selection
    : selection === undefined
      ? []
      : [selection as T]

  const updateValue = (tabKey: string, values: readonly T[]) => {
    if (mode === "multiple") {
      const nextValue = { activeTab: tabKey, selectValue: values }
      if (!controlled) setInnerValue(nextValue)
      onChange?.(nextValue)
    } else {
      const nextValue = { activeTab: tabKey, selectValue: values[0] }
      if (!controlled) setInnerValue(nextValue)
      onChange?.(nextValue)
    }
  }

  return (
    <SelectPopup
      {...restProps}
      options={allOptions}
      visibleOptions={activeTab?.tabOptions ?? []}
      selectedValues={selectedValues}
      multiple={mode === "multiple"}
      onValuesChange={(values) => updateValue(activeTab?.tabKey ?? "", values)}
      header={
        tabs.length > 0 && (
          <RadioGroup.Root
            value={activeTab?.tabKey}
            onValueChange={(tabKey) => updateValue(tabKey, selectedValues)}
            orientation="horizontal"
            aria-label="选项分类"
            className="flex shrink-0 gap-3 overflow-x-auto border-b px-3"
          >
            {tabs.map((tab) => (
              <RadioGroup.Item
                key={tab.tabKey}
                value={tab.tabKey}
                className="shrink-0 border-b-2 border-transparent py-2 text-sm text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset data-[state=checked]:border-primary-emphasis data-[state=checked]:font-medium data-[state=checked]:text-primary-emphasis"
              >
                {tab.tabLabel}
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        )
      }
    />
  )
}
