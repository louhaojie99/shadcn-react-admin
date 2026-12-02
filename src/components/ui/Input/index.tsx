import type { FC, ComponentProps } from "react"
import { useState } from "react"
import { EyeIcon, EyeOffIcon } from "lucide-react"

import { cn } from "@/utils/lib/cn"

export type InputProps = ComponentProps<"input">

export type InputPasswordProps = Omit<InputProps, "type">

export const InputRoot: FC<InputProps> = (props) => {
  const { className, type, ...restProps } = props

  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        className,
      )}
      {...restProps}
    />
  )
}

export const InputPassword: FC<InputPasswordProps> = (props) => {
  const { className, disabled, ...restProps } = props

  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOffIcon : EyeIcon

  return (
    <div data-slot="input-password" className="relative">
      <InputRoot
        {...restProps}
        type={visible ? "text" : "password"}
        className={cn("pr-11", className)}
        disabled={disabled}
      />
      <button
        type="button"
        className="absolute inset-y-0 right-0 inline-flex w-11 cursor-pointer items-center justify-center rounded-r-md text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
        aria-label={visible ? "隐藏密码" : "显示密码"}
        aria-pressed={visible}
        disabled={disabled}
        onClick={() => setVisible((current) => !current)}
      >
        <Icon className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}

export const Input = Object.assign(InputRoot, { Password: InputPassword })
