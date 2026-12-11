import { useState } from "react"
import { SelectPopup } from "./SelectPopup"
import type { SearchSelectProps, SearchSelectValue } from "./types"

export type { SearchSelectOption, SearchSelectProps, SearchSelectValue } from "./types"

export const SearchSelect = <T extends SearchSelectValue>(props: SearchSelectProps<T>) => {
  const { options, mode, defaultValue, value, onChange, ...restProps } = props

  const [innerValue, setInnerValue] = useState<T | readonly T[] | undefined>(defaultValue)
  const controlled = "value" in props
  const currentValue = controlled ? value : innerValue
  const multiple = mode === "multiple"
  const selectedValues: readonly T[] = Array.isArray(currentValue)
    ? currentValue
    : currentValue === undefined
      ? []
      : [currentValue as T]

  const handleChange = (values: T[]) => {
    if (!controlled) setInnerValue(multiple ? values : values[0])

    if (mode === "multiple") {
      onChange?.(values)
    } else {
      onChange?.(values[0])
    }
  }

  return (
    <SelectPopup
      {...restProps}
      options={options}
      selectedValues={selectedValues}
      multiple={multiple}
      onValuesChange={handleChange}
    />
  )
}
