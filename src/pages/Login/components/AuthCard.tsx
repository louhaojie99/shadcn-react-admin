import type { FC, ReactNode } from "react"

import reactLogo from "@/assets/icons/react.svg"
import bg from "@/assets/images/bg.png"

export type AuthCardProps = {
  /** 登录卡片标题。 */
  title: string
  /** 标题下方的说明。 */
  description?: ReactNode
  /** 卡片主体内容。 */
  children: ReactNode
}

export const AuthCard: FC<AuthCardProps> = (props) => {
  const { title, description, children } = props

  return (
    <main className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-muted px-5 py-8 text-foreground sm:px-8">
      <img
        src={bg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 size-full object-cover"
      />
      <section
        className="w-full max-w-100 min-w-0 rounded-2xl border border-border bg-background px-5 py-8 shadow-[0_6px_24px_-12px_rgb(28_39_62/18%)] sm:px-8"
        aria-labelledby="auth-title"
      >
        <div className="flex items-center justify-center gap-2 text-lg font-semibold tracking-tight">
          <img src={reactLogo} alt="" width="24" height="22" />
          React Admin
        </div>
        <h1 id="auth-title" className="mt-4.5 mb-5.5 text-center text-lg font-semibold">
          {title}
        </h1>
        {description && (
          <p className="-mt-3 mb-5 text-center text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
        {children}
      </section>
    </main>
  )
}
