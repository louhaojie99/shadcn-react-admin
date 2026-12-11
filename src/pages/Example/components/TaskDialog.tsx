import type { FC } from "react"
import { useForm } from "react-hook-form"
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  showMessage,
} from "@/components/ui"
import { updateExampleTask } from "@/services/exampleTask"
import type { ExampleTask, ExampleTaskUpdateData } from "@/services/types"
import { getTaskMutationError, taskStatusLabels } from "../helper"

export type TaskDialogProps = {
  /** 要编辑的任务。 */
  task: ExampleTask
  /** 取消或关闭当前弹窗。 */
  onClose: () => void
  /** 保存成功后刷新列表。 */
  onSuccess: () => void
  /** 弹窗关闭后恢复键盘焦点。 */
  onCloseAutoFocus: (event: Event) => void
}

export const TaskDialog: FC<TaskDialogProps> = (props) => {
  const { task, onClose, onSuccess, onCloseAutoFocus } = props
  const form = useForm<ExampleTaskUpdateData>({
    defaultValues: { name: task.name, status: task.status },
  })
  const pending = form.formState.isSubmitting

  const handleSave = async (values: ExampleTaskUpdateData) => {
    try {
      await updateExampleTask(task.id, { ...values, name: values.name.trim() })
      showMessage("任务已保存")
      onSuccess()
    } catch (error) {
      showMessage(getTaskMutationError(error, "保存失败，请重试。"))
    }
  }

  return (
    <Modal
      open
      onOpenChange={(open) => {
        if (!open && !pending) onClose()
      }}
    >
      <ModalContent
        showCloseButton={!pending}
        onCloseAutoFocus={onCloseAutoFocus}
        onInteractOutside={(event) => {
          if (pending) event.preventDefault()
        }}
        onEscapeKeyDown={(event) => {
          if (pending) event.preventDefault()
        }}
      >
        <ModalHeader>
          <ModalTitle>编辑任务</ModalTitle>
          <ModalDescription>{task.id}</ModalDescription>
        </ModalHeader>

        <Form {...form}>
          <form noValidate className="grid gap-4" onSubmit={form.handleSubmit(handleSave)}>
            <FormField
              control={form.control}
              name="name"
              rules={{
                validate: (value) => Boolean(value.trim()) || "请输入任务名称",
                maxLength: { value: 80, message: "任务名称最多 80 个字符" },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-normal text-muted-foreground">任务名称</FormLabel>
                  <FormControl>
                    <Input {...field} disabled={pending} />
                  </FormControl>
                  <FormMessage role="alert" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-normal text-muted-foreground">任务状态</FormLabel>
                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={pending}
                  >
                    <FormControl>
                      <SelectTrigger ref={field.ref} onBlur={field.onBlur} className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent position="popper" align="start">
                      {Object.entries(taskStatusLabels).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <ModalFooter>
              <Button
                type="button"
                variant="outline"
                disabled={pending}
                onClick={onClose}
                className="font-normal"
              >
                取消
              </Button>
              <Button type="submit" loading={pending}>
                保存
              </Button>
            </ModalFooter>
          </form>
        </Form>
      </ModalContent>
    </Modal>
  )
}
