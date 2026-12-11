import { SelectPopup } from "./SelectPopup"
import { useSearchSelection } from "./hooks/useSearchSelection"
import type { SearchSelectProps, SearchSelectValue } from "./types"

export type { SearchSelectOption, SearchSelectProps, SearchSelectValue } from "./types"

export const SearchSelect = <T extends SearchSelectValue>(props: SearchSelectProps<T>) => {
  const {
    options,
    mode: _mode,
    defaultValue: _defaultValue,
    value: _value,
    onValueChange: _onValueChange,
    ...restProps
  } = props
  const selection = useSearchSelection(props)

  return <SelectPopup {...restProps} {...selection} options={options} />
}
