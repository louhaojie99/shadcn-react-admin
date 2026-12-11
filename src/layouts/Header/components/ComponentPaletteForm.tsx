import { useId, useState } from "react"
import type { CSSProperties, FC, FormEvent } from "react"
import { Check, RotateCcw } from "lucide-react"
import { Badge, Button, Checkbox, Input, Switch } from "@/components/ui"
import { cn } from "@/utils/cn"
import {
  componentPalettes,
  defaultComponentPalette,
  getComponentThemeVariables,
  isSameComponentPalette,
  normalizeComponentColor,
  parseComponentPalette,
} from "../helpers/componentTheme"
import type { ComponentPalette } from "../helpers/componentTheme"

export type ComponentPaletteFormProps = {
  /** 当前已应用的配色。 */
  palette: ComponentPalette
  /** 应用表单中的配色。 */
  onApply: (palette: ComponentPalette) => void
  /** 取消当前编辑。 */
  onCancel: () => void
}

const colorFields = [
  { key: "primary", label: "主色" },
  { key: "secondary", label: "次要底色" },
  { key: "accent", label: "悬停底色" },
] as const

export const ComponentPaletteForm: FC<ComponentPaletteFormProps> = (props) => {
  const { palette, onApply, onCancel } = props
  const [draft, setDraft] = useState(palette)
  const fieldId = useId()
  const parsedDraft = parseComponentPalette(draft)
  const previewPalette = {
    primary: normalizeComponentColor(draft.primary) ?? palette.primary,
    secondary: normalizeComponentColor(draft.secondary) ?? palette.secondary,
    accent: normalizeComponentColor(draft.accent) ?? palette.accent,
  }
  const previewStyle: CSSProperties & Record<`--${string}`, string> =
    getComponentThemeVariables(previewPalette)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (parsedDraft) onApply(parsedDraft)
  }

  return (
    <form className="flex h-full flex-col" onSubmit={submit}>
      <div className="relative min-h-0 flex-1 space-y-6 overflow-y-auto px-4 py-5 @lg:px-6">
        <fieldset className="min-w-0">
          <legend className="mb-3 text-sm font-semibold">预设色板</legend>
          <div className="grid grid-cols-2 gap-2 @lg:grid-cols-3">
            {componentPalettes.map(({ name, colors }) => {
              const selected =
                parsedDraft !== undefined && isSameComponentPalette(parsedDraft, colors)

              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={selected}
                  className={cn(
                    "grid min-h-18 content-between gap-2 rounded-md border p-3 text-left transition-colors hover:bg-muted",
                    selected && "border-ring bg-muted",
                  )}
                  onClick={() => setDraft(colors)}
                >
                  <span className="flex flex-wrap gap-1" aria-hidden="true">
                    {colorFields.map(({ key }) => (
                      <span
                        key={key}
                        className="size-4 rounded-sm border border-black/10"
                        style={{ backgroundColor: colors[key] }}
                      />
                    ))}
                  </span>
                  <span className="flex items-center justify-between gap-1 text-sm font-medium">
                    {name}
                    {selected && (
                      <Check className="size-4 shrink-0 text-primary-emphasis" aria-hidden="true" />
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="mb-3 text-sm font-semibold">自定义颜色</legend>
          <div className="grid gap-3 @xl:grid-cols-3">
            {colorFields.map(({ key, label }) => {
              const inputId = `${fieldId}-${key}`
              const invalid = !normalizeComponentColor(draft[key])

              return (
                <div key={key} className="min-w-0">
                  <label htmlFor={inputId} className="mb-1.5 text-sm text-muted-foreground">
                    {label}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      aria-label={`选取${label}`}
                      value={previewPalette[key]}
                      className="size-9 shrink-0 cursor-pointer rounded-md border border-input bg-background p-1 focus-visible:outline-ring [&::-webkit-color-swatch]:rounded-sm [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-moz-color-swatch]:rounded-sm [&::-moz-color-swatch]:border-0"
                      onChange={(event) =>
                        setDraft({ ...draft, [key]: event.currentTarget.value.toUpperCase() })
                      }
                    />
                    <Input
                      id={inputId}
                      autoComplete="off"
                      spellCheck={false}
                      aria-invalid={invalid || undefined}
                      aria-describedby={invalid ? `${inputId}-error` : undefined}
                      className="px-2 font-mono text-sm uppercase"
                      value={draft[key]}
                      onChange={(event) => setDraft({ ...draft, [key]: event.currentTarget.value })}
                    />
                  </div>
                  {invalid && (
                    <p id={`${inputId}-error`} className="mt-1 text-xs text-destructive">
                      请输入 #RRGGBB 格式
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </fieldset>

        <section aria-labelledby={`${fieldId}-preview`}>
          <h3 id={`${fieldId}-preview`} className="mb-3 text-sm font-semibold">
            组件预览
          </h3>
          <div className="space-y-4" style={previewStyle}>
            <div className="flex flex-wrap items-center gap-2">
              <Button asChild>
                <span>主要按钮</span>
              </Button>
              <Button asChild variant="secondary">
                <span>次要按钮</span>
              </Button>
              <Button asChild variant="ghost" className="bg-accent text-accent-foreground">
                <span>悬停状态</span>
              </Button>
              <Button asChild variant="link">
                <span>文字按钮</span>
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Badge variant="secondary">状态标签</Badge>
              <label className="mb-0 inline-flex items-center gap-2 text-sm font-normal">
                <Checkbox type="button" defaultChecked />
                复选框
              </label>
              <label className="mb-0 inline-flex items-center gap-2 text-sm font-normal">
                <Switch type="button" defaultChecked />
                开关
              </label>
            </div>
          </div>
        </section>
      </div>

      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t px-4 py-3 @lg:px-6">
        <Button
          type="button"
          variant="ghost"
          className="px-2 has-[>svg]:px-2"
          onClick={() => setDraft(defaultComponentPalette)}
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          恢复默认
        </Button>
        <div className="ml-auto flex gap-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            取消
          </Button>
          <Button type="submit" disabled={!parsedDraft}>
            应用主题
          </Button>
        </div>
      </div>
    </form>
  )
}
