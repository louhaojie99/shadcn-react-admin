/** 可配置的组件配色。 */
export type ComponentPalette = {
  /** 主要按钮和选中状态的颜色。 */
  primary: string
  /** 次要按钮和徽章的底色。 */
  secondary: string
  /** 悬停和高亮状态的底色。 */
  accent: string
}

export const componentThemeStorageKey = "react-admin.component-theme"

export const defaultComponentPalette: ComponentPalette = {
  primary: "#2563EB",
  secondary: "#EFF6FF",
  accent: "#EFF6FF",
}

export const componentPalettes = [
  { name: "经典蓝", colors: defaultComponentPalette },
  { name: "靛青", colors: { primary: "#4F46E5", secondary: "#EEF2FF", accent: "#E0E7FF" } },
  { name: "松石绿", colors: { primary: "#0F766E", secondary: "#F0FDFA", accent: "#CCFBF1" } },
  { name: "葡萄紫", colors: { primary: "#7C3AED", secondary: "#F5F3FF", accent: "#EDE9FE" } },
  { name: "玫瑰红", colors: { primary: "#BE185D", secondary: "#FDF2F8", accent: "#FCE7F3" } },
  { name: "琥珀橙", colors: { primary: "#B45309", secondary: "#FFFBEB", accent: "#FEF3C7" } },
]

/** 将六位十六进制颜色统一为大写，格式无效时返回 undefined。 */
export const normalizeComponentColor = (value: unknown): string | undefined => {
  if (typeof value !== "string") return undefined

  const color = value.trim().toUpperCase()
  return /^#[0-9A-F]{6}$/.test(color) ? color : undefined
}

/** 校验从表单或浏览器存储读取的配色。 */
export const parseComponentPalette = (value: unknown): ComponentPalette | undefined => {
  if (typeof value !== "object" || value === null) return undefined

  const primaryColor = normalizeComponentColor("primary" in value ? value.primary : undefined)
  const secondaryColor = normalizeComponentColor("secondary" in value ? value.secondary : undefined)
  const accentColor = normalizeComponentColor("accent" in value ? value.accent : undefined)

  if (primaryColor && secondaryColor && accentColor) {
    return { primary: primaryColor, secondary: secondaryColor, accent: accentColor }
  }
}

/** 判断两套配色的各个颜色是否一致。 */
export const isSameComponentPalette = (first: ComponentPalette, second: ComponentPalette) => {
  return (
    first.primary === second.primary &&
    first.secondary === second.secondary &&
    first.accent === second.accent
  )
}

const white = "#FFFFFF"
const black = "#000000"

/** 计算十六进制颜色的 WCAG 相对亮度。 */
const getLuminance = (color: string) => {
  const channels = [1, 3, 5].map((offset) => {
    const channel = Number.parseInt(color.slice(offset, offset + 2), 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })

  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

/** 优先使用对比度达标的主题文字色，否则使用对比度更高的黑色或白色。 */
const getForeground = (background: string, preferred: string) => {
  const surface = getLuminance(background) + 0.05
  const text = getLuminance(preferred) + 0.05
  const contrast = Math.max(surface, text) / Math.min(surface, text)

  if (contrast >= 4.5) return preferred
  return surface / 0.05 > 1.05 / surface ? black : white
}

/** 将悬停颜色向远离文字亮度的方向调整，维持文字对比度。 */
const getHoverColor = (background: string, foreground: string, backgroundWeight = 90) => {
  const mix = getLuminance(foreground) > getLuminance(background) ? black : white
  return `color-mix(in srgb, ${background} ${backgroundWeight}%, ${mix})`
}

/** 将少量选中项文字色混入次要底色，增加侧边导航的选中辨识度。 */
const getSidebarAccent = (background: string, foreground: string) => {
  const channels = [1, 3, 5].map((offset) => {
    const base = Number.parseInt(background.slice(offset, offset + 2), 16)
    const tint = Number.parseInt(foreground.slice(offset, offset + 2), 16)
    return Math.round(base * 0.93 + tint * 0.07)
      .toString(16)
      .padStart(2, "0")
  })
  return `#${channels.join("")}`
}

/** 根据配色生成现有组件使用的颜色变量。 */
export const getComponentThemeVariables = (palette: ComponentPalette) => {
  const { primary, secondary, accent } = palette
  const isDefault = isSameComponentPalette(palette, defaultComponentPalette)
  const primaryForeground = getForeground(primary, white)
  const primaryEmphasis = getForeground("#F8FAFC", primary)
  const subtleEmphasis = primary === defaultComponentPalette.primary ? "#1D4ED8" : primaryEmphasis
  const secondaryForeground = getForeground(secondary, subtleEmphasis)
  const sidebarAccent = getSidebarAccent(secondary, secondaryForeground)
  const sidebarAccentForeground = getForeground(sidebarAccent, secondaryForeground)

  return {
    "--color-primary": primary,
    "--color-primary-foreground": primaryForeground,
    "--color-primary-emphasis": primaryEmphasis,
    "--color-primary-hover": isDefault
      ? `color-mix(in oklab, ${primary} 90%, transparent)`
      : getHoverColor(primary, primaryForeground),
    "--color-secondary": secondary,
    "--color-secondary-foreground": secondaryForeground,
    "--color-secondary-hover": isDefault
      ? `color-mix(in oklab, ${secondary} 80%, transparent)`
      : getHoverColor(secondary, secondaryForeground),
    "--color-accent": accent,
    "--color-accent-foreground": getForeground(accent, subtleEmphasis),
    "--color-sidebar-accent": sidebarAccent,
    "--color-sidebar-accent-foreground": sidebarAccentForeground,
    "--color-sidebar-accent-hover": getHoverColor(sidebarAccent, sidebarAccentForeground, 98),
    "--color-ring": primaryEmphasis,
  }
}
