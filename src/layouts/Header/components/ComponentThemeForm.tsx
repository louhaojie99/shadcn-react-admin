import { useId, useState } from "react"
import type { CSSProperties, FC, FormEvent } from "react"
import { Check, RotateCcw } from "lucide-react"
import {
  Badge,
  Button,
  Input,
  ModalClose,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  Switch,
} from "@/components/ui"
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

export type ComponentThemeFormProps = {
  /** 当前已应用的配色。 */
  palette: ComponentPalette
  /** 应用表单中的配色。 */
  onApply: (palette: ComponentPalette) => void
}

const colorFields = [
  { key: "primary", label: "主色" },
  { key: "secondary", label: "次要底色" },
  { key: "accent", label: "悬停底色" },
] as const

export const ComponentThemeForm: FC<ComponentThemeFormProps> = (props) => {
  const { palette, onApply } = props
  const [draft, setDraft] = useState(palette)
  const fieldId = useId()
  const parsedDraft = parseComponentPalette(draft)
  const previewPalette = {
    primary: normalizeComponentColor(draft.primary) ?? palette.primary,
    secondary: normalizeComponentColor(draft.secondary) ?? palette.secondary,
    accent: normalizeComponentColor(draft.accent) ?? palette.accent,
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (parsedDraft) onApply(parsedDraft)
  }

  return (
    <form className="flex min-h-0 flex-col" onSubmit={submit}>
      <ModalHeader className="shrink-0 border-b px-4 py-4 pr-12 text-left sm:px-6 sm:pr-12">
        <ModalTitle>组件主题</ModalTitle>
        <ModalDescription>为前端资产中的组件选择预设色板，或自定义颜色。</ModalDescription>
      </ModalHeader>

      <div className="grid min-h-0 gap-5 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">预设色板</legend>
          <div className="grid grid-cols-2 gap-2 min-[30rem]:grid-cols-3">
            {componentPalettes.map(({ name, colors }) => {
              const selected =
                parsedDraft !== undefined && isSameComponentPalette(parsedDraft, colors)

              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={selected}
                  className={cn(
                    "grid min-h-16 gap-2 rounded-md border p-2.5 text-left transition-colors hover:bg-muted",
                    selected && "border-ring bg-muted",
                  )}
                  onClick={() => setDraft(colors)}
                >
                  <span className="flex flex-wrap gap-1" aria-hidden="true">
                    {colorFields.map(({ key }) => (
                      <span
                        key={key}
                        className="size-4 rounded-sm border border-black/10 bg-(--swatch-color)"
                        style={{ "--swatch-color": colors[key] } as CSSProperties}
                      />
                    ))}
                  </span>
                  <span className="flex items-center justify-between gap-1 text-xs font-medium">
                    {name}
                    {selected && <Check className="size-3.5 shrink-0" aria-hidden="true" />}
                  </span>
                </button>
              )
            })}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">自定义颜色</legend>
          <div className="grid gap-3 min-[30rem]:grid-cols-3">
            {colorFields.map(({ key, label }) => {
              const inputId = `${fieldId}-${key}`
              const invalid = !normalizeComponentColor(draft[key])

              return (
                <div key={key} className="min-w-0">
                  <label htmlFor={inputId} className="mb-1.5 text-xs text-muted-foreground">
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
          <h3 id={`${fieldId}-preview`} className="mb-2 text-sm font-medium">
            组件预览
          </h3>
          <div
            className="flex flex-wrap items-center gap-2.5 rounded-md border bg-muted p-3"
            style={getComponentThemeVariables(previewPalette) as CSSProperties}
          >
            <Button asChild size="sm" className="cursor-default">
              <span>主要按钮</span>
            </Button>
            <Button asChild size="sm" variant="secondary" className="cursor-default">
              <span>次要按钮</span>
            </Button>
            <Badge className="bg-accent text-accent-foreground">悬停状态</Badge>
            <Switch aria-label="预览开关" type="button" defaultChecked />
          </div>
        </section>
      </div>

      <ModalFooter className="shrink-0 flex-row flex-wrap items-center justify-end gap-x-2 gap-y-1 border-t px-4 py-3 sm:px-6">
        <Button
          type="button"
          variant="ghost"
          className="mr-auto px-2 has-[>svg]:px-2"
          onClick={() => setDraft(defaultComponentPalette)}
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          恢复默认
        </Button>
        <ModalClose asChild>
          <Button type="button" variant="outline">
            取消
          </Button>
        </ModalClose>
        <Button type="submit" disabled={!parsedDraft}>
          应用主题
        </Button>
      </ModalFooter>
    </form>
  )
}
