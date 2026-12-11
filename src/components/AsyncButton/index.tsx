import type { FC, MouseEvent } from "react"
import { useState } from "react"
import { Button, type ButtonProps } from "@/components/ui/Button"

export interface AsyncButtonProps extends Omit<ButtonProps, "onClick"> {
  /** 点击时调用，返回 Promise 时自动显示加载状态。 */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void | PromiseLike<unknown>
}

export const AsyncButton: FC<AsyncButtonProps> = (props) => {
  const { onClick: onButtonClick, loading = false, ...restProps } = props

  const [pending, setPending] = useState(false)

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    const result = onButtonClick?.(event)

    if (!result || typeof result.then !== "function") return

    setPending(true)

    try {
      await result
    } finally {
      setPending(false)
    }
  }

  return <Button {...restProps} loading={loading || pending} onClick={handleClick} />
}
