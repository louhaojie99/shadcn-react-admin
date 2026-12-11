/** 将日期按浏览器本地时区格式化为 YYYY/M/D HH:mm:ss，无效日期返回空字符串。 */
export const formatDateTime = (value: string | number | Date): string => {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ""

  const year = String(date.getFullYear()).padStart(4, "0")
  const time = [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((part) => String(part).padStart(2, "0"))
    .join(":")

  return `${year}/${date.getMonth() + 1}/${date.getDate()} ${time}`
}
