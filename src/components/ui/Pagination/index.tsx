import type { FC, SubmitEvent } from "react"
import { clamp, sortBy, uniq } from "lodash-es"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "../Button"
import { InputNumber } from "../InputNumber"
import { Select } from "../Select"
import { SelectContent } from "../Select/SelectContent"
import { SelectItem } from "../Select/SelectItem"
import { SelectTrigger } from "../Select/SelectTrigger"
import { SelectValue } from "../Select/SelectValue"
import { getVisiblePages } from "./helper"

export type PaginationProps = {
  /** 从 1 开始的当前页码。 */
  page: number
  /** 每页数据条数。 */
  pageSize: number
  /** 数据总条数。 */
  total: number
  /** 可选的每页条数。 */
  pageSizes?: readonly number[]
  /** 是否暂时禁用翻页、修改条数和跳转。 */
  disabled?: boolean
  /** 页码变化时调用。 */
  onPageChange: (page: number) => void
  /** 每页条数变化时调用。 */
  onPageSizeChange: (pageSize: number) => void
}

const defaultPageSizes = [10, 20, 50]

export const Pagination: FC<PaginationProps> = (props) => {
  const {
    page,
    pageSize,
    total,
    pageSizes = defaultPageSizes,
    disabled = false,
    onPageChange,
    onPageSizeChange,
  } = props
  const pageCount = Math.max(1, Math.ceil(total / Math.max(1, pageSize)))
  const currentPage = clamp(page, 1, pageCount)
  const sizeOptions = sortBy(uniq([...pageSizes, pageSize]))
  const visiblePages = getVisiblePages(currentPage, pageCount)

  const changePage = (nextPage: number) => {
    if (!disabled && nextPage !== currentPage && nextPage >= 1 && nextPage <= pageCount) {
      onPageChange(nextPage)
    }
  }

  const handleJump = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const target = Number(new FormData(form).get("page"))
    if (!Number.isSafeInteger(target) || target < 1 || target > pageCount) return

    changePage(target)
    form.reset()
  }

  return (
    <nav
      aria-label="列表分页"
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
    >
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="text-muted-foreground">共 {total} 条</span>
        <Select
          disabled={disabled}
          value={String(pageSize)}
          onValueChange={(value) => onPageSizeChange(Number(value))}
        >
          <SelectTrigger size="sm" aria-label="每页条数">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper" align="start">
            {sizeOptions.map((size) => (
              <SelectItem key={size} value={String(size)}>
                {size} 条 / 页
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex max-w-full flex-wrap items-center gap-x-4 gap-y-3">
        <div className="flex flex-wrap items-center gap-1">
          <Button
            type="button"
            size="icon-sm"
            variant="outline"
            aria-label="上一页"
            aria-disabled={disabled || currentPage === 1}
            className="aria-disabled:opacity-50"
            onClick={() => changePage(currentPage - 1)}
          >
            <ChevronLeft aria-hidden />
          </Button>
          {visiblePages.map((number, index) => (
            <div key={number} className="flex items-center gap-1">
              {index > 0 && number - visiblePages[index - 1] > 1 && (
                <span aria-hidden className="px-1 text-sm text-muted-foreground">
                  …
                </span>
              )}
              <Button
                type="button"
                size="sm"
                variant={number === currentPage ? "secondary" : "ghost"}
                className="min-w-8 px-1.5 font-normal tabular-nums aria-current:font-medium aria-disabled:opacity-50"
                aria-current={number === currentPage ? "page" : undefined}
                aria-label={`第 ${number} 页`}
                aria-disabled={disabled}
                onClick={() => changePage(number)}
              >
                {number}
              </Button>
            </div>
          ))}
          <Button
            type="button"
            size="icon-sm"
            variant="outline"
            aria-label="下一页"
            aria-disabled={disabled || currentPage === pageCount}
            className="aria-disabled:opacity-50"
            onClick={() => changePage(currentPage + 1)}
          >
            <ChevronRight aria-hidden />
          </Button>
        </div>
        <form className="flex items-center gap-2" onSubmit={handleJump}>
          <InputNumber
            name="page"
            aria-label="跳至页码"
            placeholder={String(currentPage)}
            min={1}
            max={pageCount}
            step={1}
            required
            disabled={disabled || pageCount === 1}
            className="h-8 w-16 tabular-nums"
          />
          <Button
            type="submit"
            size="sm"
            variant="outline"
            disabled={disabled || pageCount === 1}
            className="font-normal"
          >
            跳转
          </Button>
        </form>
      </div>
    </nav>
  )
}
