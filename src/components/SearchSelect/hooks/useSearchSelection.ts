import type { MaybeArray } from "@/types"
import { useControllableValue } from "ahooks"
import type { SearchSelectionProps, SearchSelectValue } from "../types"

const isSingleValue = <T extends SearchSelectValue>(value: MaybeArray<T> | undefined): value is T =>
  typeof value === "string" || typeof value === "number"

/** 统一单选和多选的受控、非受控状态，对外保留各模式的准确回调类型。 */
export const useSearchSelection = <T extends SearchSelectValue>(props: SearchSelectionProps<T>) => {
  const { mode, onValueChange } = props
  const [value, setValue] = useControllableValue<MaybeArray<T> | undefined>(props)
  const selectedValues = isSingleValue(value) ? [value] : (value ?? [])

  const onValuesChange = (values: T[]) => {
    if (mode === "multiple") {
      setValue(values)
      onValueChange?.(values)
    } else {
      setValue(values[0])
      onValueChange?.(values[0])
    }
  }

  return { selectedValues, multiple: mode === "multiple", onValuesChange }
}
