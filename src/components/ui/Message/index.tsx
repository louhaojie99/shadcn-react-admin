import { toast, Toaster, type ToasterProps, type ExternalToast } from "sonner"
import type { ReactNode } from "react"

export type MessageProps = Omit<ToasterProps, "id">
export function Message(props: MessageProps) {
  return <Toaster position="top-center" duration={2500} {...props} id="message" />
}
export function showMessage(content: ReactNode, options?: Omit<ExternalToast, "toasterId">) {
  return toast(content, { ...options, toasterId: "message" })
}
