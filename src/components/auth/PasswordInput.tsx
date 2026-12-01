import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { Input, type InputProps } from "@/components/ui/Input"

export function PasswordInput(props: Omit<InputProps, "type">) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye
  return (
    <div className="auth-password">
      <Input {...props} type={visible ? "text" : "password"} />
      <button
        type="button"
        aria-label={visible ? "隐藏密码" : "显示密码"}
        aria-pressed={visible}
        onClick={() => setVisible(!visible)}
      >
        <Icon size={16} aria-hidden />
      </button>
    </div>
  )
}
