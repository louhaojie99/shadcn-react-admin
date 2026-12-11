import { Form, useActionData, useNavigation } from "react-router"

import { Button, Checkbox, Input } from "@/components/ui"
import type { loginAction } from "@/router/routes/login"
import { demoAccount } from "@/services/auth"

import { AuthCard } from "./components/AuthCard"

export const Login = () => {
  const error = useActionData<typeof loginAction>()
  const busy = useNavigation().state !== "idle"

  return (
    <AuthCard title="账号登录">
      <Form method="post" className="grid gap-4.5">
        <div>
          <label className="mb-1.75 block text-sm font-medium" htmlFor="login-name">
            <span className="mr-1 text-destructive" aria-hidden="true">
              *
            </span>
            登录名
          </label>
          <Input
            id="login-name"
            name="username"
            autoComplete="username"
            defaultValue={demoAccount.username}
            className="h-11 rounded-lg bg-muted/40 text-base"
            required
          />
        </div>
        <div>
          <label className="mb-1.75 block text-sm font-medium" htmlFor="login-password">
            <span className="mr-1 text-destructive" aria-hidden="true">
              *
            </span>
            密码
          </label>
          <Input.Password
            id="login-password"
            name="password"
            autoComplete="current-password"
            defaultValue={demoAccount.password}
            placeholder="请输入密码"
            className="h-11 rounded-lg bg-muted/40 text-base"
            required
          />
        </div>
        <div className="flex min-h-7 items-center justify-between gap-2.5 text-sm">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-muted-foreground">
            <Checkbox name="remember" defaultChecked />
            保持登录
          </label>
        </div>
        {error && (
          <p role="alert" className="text-sm leading-relaxed text-destructive">
            {error}
          </p>
        )}
        <Button className="h-11 w-full rounded-lg text-[15px]" type="submit" loading={busy}>
          {busy ? "正在登录…" : "登录"}
        </Button>
      </Form>
    </AuthCard>
  )
}
