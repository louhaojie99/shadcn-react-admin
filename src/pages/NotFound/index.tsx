import { Link } from "react-router"
import { Button } from "@/components/ui/Button"

export const NotFound = () => {
  return (
    <main className="grid min-h-svh place-content-center justify-items-center gap-4">
      <h1 className="text-2xl font-semibold">404 · 页面不存在</h1>
      <Button asChild>
        <Link to="/">返回首页</Link>
      </Button>
    </main>
  )
}
