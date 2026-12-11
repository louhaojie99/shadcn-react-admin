import { toast, Toaster, type ToasterProps, type ExternalToast } from "sonner"
import type { FC, ReactNode } from "react"

export type NotificationProps = Omit<ToasterProps, "id">

export type NotificationType = "success" | "info" | "warning" | "error"

export interface ShowNotificationOptions extends Omit<ExternalToast, "toasterId"> {
  /** 通知状态，默认显示信息通知。 */
  type?: NotificationType
}

export const Notification: FC<NotificationProps> = (props) => {
  const { toastOptions, ...restProps } = props

  return (
    <Toaster
      position="top-right"
      closeButton
      duration={5000}
      richColors
      {...restProps}
      toastOptions={{ closeButtonAriaLabel: "关闭通知", ...toastOptions }}
      id="notification"
    />
  )
}

/** 显示带状态的全局通知。 */
export const showNotification = (title: ReactNode, options: ShowNotificationOptions = {}) => {
  const { type = "info", ...restOptions } = options

  return toast[type](title, { ...restOptions, toasterId: "notification" })
}
