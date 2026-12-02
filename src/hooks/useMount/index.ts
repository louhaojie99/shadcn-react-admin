import { useEffect, useEffectEvent } from "react"

/** 在组件挂载时执行回调函数。 */
export const useMount = (callback: () => void): void => {
  const onMount = useEffectEvent(callback)

  useEffect(() => onMount(), [])
}
