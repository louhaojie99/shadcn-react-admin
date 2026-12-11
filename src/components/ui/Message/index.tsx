import { toast, Toaster, type ToasterProps, type ExternalToast } from "sonner"
import type { FC, ReactNode } from "react"

export type MessageProps = Omit<ToasterProps, "id">

export const Message: FC<MessageProps> = (props) => {
  return <Toaster position="top-center" duration={2500} {...props} id="message" />
}

/** 显示全局消息提示。 */
export const showMessage = (content: ReactNode, options?: Omit<ExternalToast, "toasterId">) => {
  return toast(content, { ...options, toasterId: "message" })
}
