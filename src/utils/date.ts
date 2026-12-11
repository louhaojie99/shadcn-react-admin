import dayjs from "dayjs"

/** 将日期按浏览器本地时区格式化为 YYYY/M/D HH:mm:ss，无效日期返回空字符串。 */
export const formatDateTime = (value: string | number | Date): string => {
  const date = dayjs(value)
  return date.isValid() ? date.format("YYYY/M/D HH:mm:ss") : ""
}
