import type { FC, ReactNode } from "react"

export type PreviewCardProps = {
  /** 组件或组件族名称。 */
  title: string
  /** 组件用途说明。 */
  description: string
  /** 组件源文件路径。 */
  path: string
  /** 组件视觉预览内容。 */
  children: ReactNode
  /** 是否占据整行宽度。 */
  fullWidth?: boolean
}

export const PreviewCard: FC<PreviewCardProps> = (props) => {
  const { title, description, path, children, fullWidth = false } = props

  return (
    <article className={fullWidth ? "min-w-0 lg:col-span-2" : "min-w-0"}>
      <div className="flex h-full min-h-64 flex-col overflow-hidden rounded-lg border bg-background">
        <div className="border-b px-4 py-3">
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          <p className="mt-2 font-mono text-xs text-muted-foreground">{path}</p>
        </div>
        <div className="flex min-h-40 flex-1 items-center p-4 sm:p-5">{children}</div>
      </div>
    </article>
  )
}
