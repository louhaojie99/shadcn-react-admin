import { toast, Toaster, type ToasterProps, type ExternalToast } from "sonner"
import type { FC, ReactNode } from "react"
import { cn } from "@/utils/cn"
import type { NotificationType } from "../Notification"

export type MessageProps = Omit<ToasterProps, "id">

export interface ShowMessageOptions extends Omit<ExternalToast, "toasterId"> {
  /** 消息状态，默认显示信息提示。 */
  type?: NotificationType
}

export const Message: FC<MessageProps> = (props) => {
  const { className, toastOptions, ...restProps } = props

  return (
    <Toaster
      position="top-center"
      duration={2500}
      richColors
      containerAriaLabel="消息提示"
      {...restProps}
      className={cn(
        "data-[x-position=center]:right-auto! data-[x-position=center]:left-1/2! data-[x-position=center]:max-w-[calc(100%-var(--mobile-offset-left)-var(--mobile-offset-right))] data-[x-position=center]:transform-[translateX(-50%)]!",
        "data-[sonner-theme=light]:[--success-text:var(--color-success)]! data-[sonner-theme=light]:[--info-text:var(--color-info)]! data-[sonner-theme=light]:[--warning-text:var(--color-warning)]! data-[sonner-theme=light]:[--error-text:var(--color-destructive)]!",
        className,
      )}
      toastOptions={{
        closeButtonAriaLabel: "关闭消息",
        ...toastOptions,
        classNames: {
          toast:
            "data-[styled=true]:gap-2.5! data-[styled=true]:border-0! data-[styled=true]:px-3! data-[styled=true]:py-2! data-[styled=true]:text-sm! data-[styled=true]:data-[x-position=center]:right-auto! data-[styled=true]:data-[x-position=center]:left-1/2! data-[styled=true]:data-[x-position=center]:w-max! data-[styled=true]:data-[x-position=center]:max-w-full data-[styled=true]:data-[x-position=center]:-translate-x-1/2",
          icon: "in-data-[styled=true]:m-0! in-data-[styled=true]:justify-center! in-data-[styled=true]:[&_svg]:m-0!",
          ...toastOptions?.classNames,
        },
      }}
      id="message"
    />
  )
}

/** 显示全局消息提示。 */
export const showMessage = (content: ReactNode, options: ShowMessageOptions = {}) => {
  const { type = "info", ...restOptions } = options

  return toast[type](content, { ...restOptions, toasterId: "message" })
}
