import { useState } from "react"
import { uniqBy } from "lodash-es"
import { RadioGroup } from "radix-ui"
import { SelectPopup } from "@/components/SearchSelect/SelectPopup"
import { useSearchSelection } from "@/components/SearchSelect/hooks/useSearchSelection"
import type {
  SearchSelectOption,
  SearchSelectTriggerProps,
  SearchSelectionProps,
  SearchSelectValue,
} from "@/components/SearchSelect/types"

export interface TabsSelectGroup<T extends SearchSelectValue> {
  /** 分类唯一标识。 */
  key: string
  /** 分类显示名称。 */
  label: string
  /** 分类下的选项，选项值在所有分类中唯一。 */
  options: ReadonlyArray<SearchSelectOption<T>>
}

export type TabsSelectProps<T extends SearchSelectValue = SearchSelectValue> =
  SearchSelectTriggerProps &
    SearchSelectionProps<T> & {
      /** 分类及其对应的选项。 */
      groups: ReadonlyArray<TabsSelectGroup<T>>
    }

export const TabsSelect = <T extends SearchSelectValue>(props: TabsSelectProps<T>) => {
  const {
    groups,
    mode: _mode,
    value: _value,
    defaultValue: _defaultValue,
    onValueChange: _onValueChange,
    ...restProps
  } = props
  const selection = useSearchSelection(props)
  const [activeKey, setActiveKey] = useState("all")
  const options = uniqBy(
    groups.flatMap((group) => group.options),
    "value",
  )
  const tabs = [
    { key: "all", label: "全部", options },
    ...groups.map((group) => ({ ...group, key: `group:${group.key}` })),
  ]
  const activeGroup = tabs.find((tab) => tab.key === activeKey) ?? tabs[0]

  return (
    <SelectPopup
      {...restProps}
      {...selection}
      options={options}
      visibleOptions={activeGroup.options}
      header={
        groups.length > 0 && (
          <RadioGroup.Root
            value={activeGroup.key}
            onValueChange={setActiveKey}
            orientation="horizontal"
            aria-label="选项分类"
            className="flex shrink-0 gap-3 overflow-x-auto border-b px-3"
          >
            {tabs.map((tab) => (
              <RadioGroup.Item
                key={tab.key}
                value={tab.key}
                className="shrink-0 border-b-2 border-transparent py-2 text-sm text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset data-[state=checked]:border-primary-emphasis data-[state=checked]:font-medium data-[state=checked]:text-primary-emphasis"
              >
                {tab.label}
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        )
      }
    />
  )
}
