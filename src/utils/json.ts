/** 解析 JSON 字符串，输入为空或解析失败时返回默认值。 */
export const jsonParse = <T>(value: string | null | undefined, defaultValue: T): T => {
  if (!value) {
    return defaultValue
  }

  try {
    return JSON.parse(value) as T
  } catch {
    return defaultValue
  }
}
