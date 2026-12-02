import { toast, Toaster, type ToasterProps, type ExternalToast } from "sonner"
import type { FC, ReactNode } from "react"

export type NotificationProps = Omit<ToasterProps, "id">

export const Notification: FC<NotificationProps> = (props) => {
  return <Toaster position="top-right" closeButton duration={5000} {...props} id="notification" />
}

export function showNotification(title: ReactNode, options?: Omit<ExternalToast, "toasterId">) {
  return toast(title, { ...options, toasterId: "notification" })
}
