import { useRef, type FC } from "react"
import { Button, Popconfirm, showMessage } from "@/components/ui"
import { deleteExampleTask } from "@/services/exampleTask"
import { getTaskMutationError } from "../helper"

export type DeleteTaskButtonProps = {
  /** 要删除的任务编号。 */
  taskId: string
  /** 删除成功后通知列表刷新。 */
  onSuccess: () => void
  /** 删除后触发按钮消失时恢复焦点。 */
  onDeletedFocus: () => void
}

export const DeleteTaskButton: FC<DeleteTaskButtonProps> = (props) => {
  const { taskId, onSuccess, onDeletedFocus } = props
  const deleted = useRef(false)

  const handleConfirm = async () => {
    try {
      await deleteExampleTask(taskId)
    } catch (error) {
      showMessage(getTaskMutationError(error, "删除失败，请重试。"), { type: "error" })
      return false
    }

    deleted.current = true
    showMessage("任务已删除", { type: "success" })
    onSuccess()
  }

  return (
    <Popconfirm
      title={`确认删除 ${taskId}？删除后无法恢复。`}
      confirmText="确认删除"
      confirmVariant="destructive"
      onConfirm={handleConfirm}
      onCloseAutoFocus={(event) => {
        if (deleted.current) {
          event.preventDefault()
          onDeletedFocus()
        }
      }}
    >
      <Button
        type="button"
        variant="link"
        size="sm"
        className="px-1.5 font-normal text-destructive"
        aria-label={`删除 ${taskId}`}
      >
        删除
      </Button>
    </Popconfirm>
  )
}
