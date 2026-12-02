import { useState } from "react"
import { Outlet } from "react-router"
import { cn } from "@/utils/lib/cn"
import { Aside } from "./Aside"
import { Header } from "./Header"

export const Layout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="min-h-svh bg-[#f1f3f6]">
      <Aside collapsed={sidebarCollapsed} onCollapsedChange={setSidebarCollapsed} />
      <div
        className={cn(
          "min-w-0 transition-[padding] duration-200",
          sidebarCollapsed ? "lg:pl-20" : "lg:pl-58",
        )}
      >
        <Header />
        <main className="min-h-[calc(100svh-4rem)]" aria-label="工作台">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
