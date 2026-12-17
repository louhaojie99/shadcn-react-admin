import type { FC } from "react"
import type { TableFeedbackProps } from "../types"
import { TableEmpty } from "./TableEmpty"
import { TableError } from "./TableError"
import { TableLoading } from "./TableLoading"

export const TableFeedback: FC<TableFeedbackProps> = (props) => {
  const { loading, failed, loadingText, errorText, emptyText, emptyDescription, onRetry } = props
  if (loading) return <TableLoading text={loadingText} />
  if (failed) return <TableError text={errorText} onRetry={onRetry} />

  return <TableEmpty text={emptyText} description={emptyDescription} />
}
