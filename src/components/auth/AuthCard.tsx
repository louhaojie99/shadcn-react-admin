import type { ReactNode } from "react"
import reactLogo from "@/assets/react.svg"
import "./auth.css"

export function AuthCard({
  title,
  description,
  children,
}: {
  title: string
  description?: ReactNode
  children: ReactNode
}) {
  return (
    <main className="auth-screen">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="auth-brand">
          <img src={reactLogo} alt="" width="24" height="22" />
          React Admin
        </div>
        <h1 id="auth-title">{title}</h1>
        {description && <p className="auth-description">{description}</p>}
        {children}
      </section>
    </main>
  )
}
