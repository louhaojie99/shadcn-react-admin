import dayjs, { type Dayjs } from "dayjs"
import utc from "dayjs/plugin/utc"

dayjs.extend(utc)

export const dateFormat = "YYYY-MM-DD"
export const firstDate = dayjs.utc("0001-01-01T00:00:00Z")
export const lastDate = dayjs.utc("+275760-09-13T00:00:00Z")

const epoch = dayjs.utc("1970-01-01")

/** 按原生输入值的格式读取有效日期。 */
export const parseCalendarDate = (value: unknown): Dayjs | undefined => {
  if (typeof value !== "string" || !/^\d{4,}-\d{2}-\d{2}$/.test(value)) return

  const [year, month, day] = value.split("-")
  const yearNumber = Number(year)
  if (yearNumber < 1 || yearNumber > lastDate.year()) return

  const normalizedYear = String(yearNumber).padStart(4, "0")
  const isoYear = yearNumber > 9999 ? `+${normalizedYear.padStart(6, "0")}` : normalizedYear
  const date = dayjs.utc(`${isoYear}-${month}-${day}T00:00:00Z`)
  if (date.isValid() && date.format(dateFormat) === `${normalizedYear}-${month}-${day}`) return date
}

/** 获取本地今天的日期，后续以整天为单位计算。 */
export const getToday = (): Dayjs => dayjs().utc(true).startOf("day")

/** 按周日开头生成六周日期，保持月份切换前后的弹层高度一致。 */
export const getCalendarWeeks = (month: Dayjs): Dayjs[][] => {
  const firstDay = month.subtract(month.day(), "day")
  return Array.from({ length: 6 }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => firstDay.add(week * 7 + day, "day")),
  )
}

/** 将日期限制在允许浏览的范围内。 */
export const clampCalendarDate = (date: Dayjs, min: Dayjs, max: Dayjs): Dayjs => {
  if (date.isBefore(min)) return min
  if (!date.isValid() || date.isAfter(max)) return max
  return date
}

/** 获取方向键、周首尾和翻页键对应的目标日期。 */
export const getKeyboardDate = (date: Dayjs, key: string, shiftKey: boolean): Dayjs | undefined => {
  switch (key) {
    case "ArrowLeft":
      return date.subtract(1, "day")
    case "ArrowRight":
      return date.add(1, "day")
    case "ArrowUp":
      return date.subtract(7, "day")
    case "ArrowDown":
      return date.add(7, "day")
    case "Home":
      return date.subtract(date.day(), "day")
    case "End":
      return date.add(6 - date.day(), "day")
    case "PageUp":
      return date.subtract(shiftKey ? 12 : 1, "month")
    case "PageDown":
      return date.add(shiftKey ? 12 : 1, "month")
  }
}

/** 检查日期是否符合原生日期输入的步长约束。 */
export const matchesDateStep = (date: Dayjs, step: number | string, base = epoch): boolean => {
  const days = Number(step)
  if (!Number.isFinite(days) || days <= 0 || days === 1) return true

  const remainder = Math.abs(date.diff(base, "day") % days)
  return remainder < 1e-7 || days - remainder < 1e-7
}
