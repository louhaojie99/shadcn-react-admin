import { useState, type FC, type MouseEvent } from "react"
import { useLockFn } from "ahooks"
import type { Awaitable } from "@/types"
import { Button, type ButtonProps } from "@/components/ui/Button"

export interface AsyncButtonProps extends Omit<
  Extract<ButtonProps, { asChild?: false }>,
  "onClick" | "asChild"
> {
  /** 点击时调用，返回 Promise 时自动显示加载状态。 */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => Awaitable<void>
}

export const AsyncButton: FC<AsyncButtonProps> = (props) => {
  const { onClick, loading = false, ...restProps } = props
  const [pending, setPending] = useState(false)

  const handleClick = useLockFn(async (event: MouseEvent<HTMLButtonElement>) => {
    const result = onClick?.(event)
    if (!result) return

    setPending(true)
    try {
      await result
    } finally {
      setPending(false)
    }
  })

  return <Button {...restProps} loading={loading || pending} onClick={handleClick} />
}
