import type { FC } from "react"
import { CircleAlert } from "lucide-react"
import { Button } from "@/components/ui/Button"

export type DefaultErrorBoundaryProps = {
  /** 重试出现异常的内容。 */
  resetError: () => void
}

export const DefaultErrorBoundary: FC<DefaultErrorBoundaryProps> = (props) => {
  const { resetError } = props

  return (
    <div className="flex min-h-64 flex-1 flex-col items-center justify-center gap-4 px-4 py-8 text-center">
      <div role="alert" className="flex max-w-sm flex-col items-center gap-2">
        <div className="grid size-12 place-items-center rounded-full bg-destructive/10 text-destructive">
          <CircleAlert className="size-6" aria-hidden="true" />
        </div>
        <h2 className="text-lg font-semibold">页面加载失败</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          当前内容暂时无法显示，请稍后重试。
        </p>
      </div>
      <Button type="button" variant="outline" onClick={resetError}>
        重新加载
      </Button>
    </div>
  )
}
