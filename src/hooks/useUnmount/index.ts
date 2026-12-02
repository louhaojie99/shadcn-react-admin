import { useEffect, useEffectEvent } from "react"

export const useUnmount = (callback: () => void): void => {
  const onUnmount = useEffectEvent(callback)

  useEffect(() => {
    return () => onUnmount()
  }, [])
}
