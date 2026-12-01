import { Form, useActionData, useNavigation } from "react-router"
import { Button, Checkbox, Input } from "@/components/ui"
import { AuthCard } from "@/components/auth/AuthCard"
import { PasswordInput } from "@/components/auth/PasswordInput"
import { demoAccount } from "@/services/auth"

export function Login() {
  const error = useActionData<string>()
  const busy = useNavigation().state !== "idle"
  return (
    <AuthCard title="账号登录">
      <Form method="post" className="auth-form">
        <div className="auth-field">
          <label htmlFor="login-name">登录名</label>
          <Input
            id="login-name"
            name="username"
            autoComplete="username"
            defaultValue={demoAccount.username}
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="login-password">密码</label>
          <PasswordInput
            id="login-password"
            name="password"
            autoComplete="current-password"
            defaultValue={demoAccount.password}
            placeholder="请输入密码"
            required
          />
        </div>
        <div className="auth-options">
          <label>
            <Checkbox name="remember" defaultChecked />
            保持登录
          </label>
        </div>
        {error && (
          <p role="alert" className="auth-error">
            {error}
          </p>
        )}
        <Button className="auth-submit" type="submit" disabled={busy}>
          {busy ? "正在登录…" : "登录"}
        </Button>
      </Form>
    </AuthCard>
  )
}
