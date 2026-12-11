import type { FC } from "react"
import { Drawer, Tabs } from "@/components/ui"
import type { ComponentPalette } from "../helpers/componentTheme"
import { ComponentPaletteForm } from "./ComponentPaletteForm"
import { TableAppearanceSettings } from "./TableAppearanceSettings"

export type ThemeSettingsDrawerProps = {
  /** 抽屉是否打开。 */
  open: boolean
  /** 当前已应用的组件配色。 */
  palette: ComponentPalette
  /** 表格默认是否展示边框。 */
  tableBordered: boolean
  /** 更新表格的默认边框。 */
  onTableBorderChange: (bordered: boolean) => void
  /** 更新抽屉的打开状态。 */
  onOpenChange: (open: boolean) => void
  /** 应用组件配色。 */
  onApply: (palette: ComponentPalette) => void
  /** 关闭后恢复焦点。 */
  onCloseAutoFocus: (event: Event) => void
}

export const ThemeSettingsDrawer: FC<ThemeSettingsDrawerProps> = (props) => {
  const {
    open,
    palette,
    tableBordered,
    onTableBorderChange,
    onOpenChange,
    onApply,
    onCloseAutoFocus,
  } = props

  return (
    <Drawer
      open={open}
      title="主题配置"
      resizable
      resizeMaxWidth={960}
      className="w-2xl gap-0 p-0"
      paneClassName="@container overflow-clip"
      headerClassName="shrink-0 px-4 pt-4 pb-2 @lg:px-6 @lg:pt-5"
      onOpenChange={onOpenChange}
      onCloseAutoFocus={onCloseAutoFocus}
    >
      <Tabs
        label="主题分类"
        variant="underline"
        className="min-h-0 flex-1 gap-0"
        listClassName="shrink-0 px-4 @lg:px-6"
        contentClassName="min-h-0 flex-1"
        items={[
          {
            value: "component-palette",
            label: "组件配色",
            keepMounted: true,
            content: (
              <ComponentPaletteForm
                palette={palette}
                onApply={onApply}
                onCancel={() => onOpenChange(false)}
              />
            ),
          },
          {
            value: "table-appearance",
            label: "表格样式",
            content: (
              <TableAppearanceSettings
                bordered={tableBordered}
                onBorderChange={onTableBorderChange}
              />
            ),
          },
        ]}
      />
    </Drawer>
  )
}
