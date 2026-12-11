/** 解析 JSON 字符串，输入为空或解析失败时返回默认值，调用方须校验数据结构。 */
export const jsonParse = (
  value: string | null | undefined,
  defaultValue: unknown = null,
): unknown => {
  if (!value) return defaultValue

  try {
    return JSON.parse(value)
  } catch {
    return defaultValue
  }
}
