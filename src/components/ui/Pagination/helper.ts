/** 生成显示的页码，保留首尾页和当前页附近的页码。 */
export const getVisiblePages = (page: number, pageCount: number): number[] => {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1)

  const start = Math.max(2, Math.min(page - 1, pageCount - 4))
  const end = Math.min(pageCount - 1, Math.max(page + 1, 5))

  return [1, ...Array.from({ length: end - start + 1 }, (_, index) => start + index), pageCount]
}
