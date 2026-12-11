import { useRef, useState, type FC } from "react"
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
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const deleted = useRef(false)

  const handleConfirm = async () => {
    setLoading(true)
    try {
      await deleteExampleTask(taskId)
      deleted.current = true
      setOpen(false)
      showMessage("任务已删除")
      onSuccess()
    } catch (error) {
      showMessage(getTaskMutationError(error, "删除失败，请重试。"))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Popconfirm
      open={open}
      onOpenChange={(nextOpen) => {
        if (!loading) setOpen(nextOpen)
      }}
      title={`确认删除 ${taskId}？删除后无法恢复。`}
      confirmText="确认删除"
      confirmVariant="destructive"
      closeOnConfirm={false}
      loading={loading}
      onConfirm={() => void handleConfirm()}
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
