import {
  Button,
  Drawer,
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
  Popconfirm,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Tooltip,
  Space,
  showMessage,
  showNotification,
} from "@/components/ui"
import { sleep } from "@/utils/sleep"
import { PreviewCard } from "./PreviewCard"

export const OverlayPreviews = () => {
  return (
    <>
      <PreviewCard
        title="Tooltip"
        description="在悬停或键盘聚焦时显示提示。"
        path="src/components/ui/Tooltip"
      >
        <Tooltip content="查看更多组件说明">
          <Button variant="outline">查看说明</Button>
        </Tooltip>
      </PreviewCard>

      <PreviewCard
        title="Select"
        description="带分组和选中状态的下拉选择。"
        path="src/components/ui/Select"
      >
        <Select defaultValue="button">
          <SelectTrigger className="w-full max-w-64">
            <SelectValue placeholder="选择组件" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>基础组件</SelectLabel>
              <SelectItem value="button">Button</SelectItem>
              <SelectItem value="input">Input</SelectItem>
              <SelectItem value="select">Select</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>反馈组件</SelectLabel>
              <SelectItem value="message">Message</SelectItem>
              <SelectItem value="modal">Modal</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </PreviewCard>

      <PreviewCard
        title="Popover"
        description="带箭头指向触发器的轻量信息浮层。"
        path="src/components/ui/Popover"
      >
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">打开气泡卡片</Button>
          </PopoverTrigger>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>组件说明</PopoverTitle>
              <PopoverDescription>通过组合子组件构建结构化浮层内容。</PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      </PreviewCard>

      <PreviewCard
        title="Popconfirm"
        description="在执行操作前提供二次确认。"
        path="src/components/ui/Popconfirm"
      >
        <Popconfirm
          title="确认移除这个组件吗？"
          onConfirm={async () => {
            await sleep(600)
            showMessage("操作已确认", { type: "success" })
          }}
        >
          <Button variant="outline">操作确认</Button>
        </Popconfirm>
      </PreviewCard>

      <PreviewCard
        title="Modal"
        description="用于聚焦处理独立任务的居中弹窗，支持自定义遮罩。"
        path="src/components/ui/Modal"
      >
        <Modal>
          <ModalTrigger asChild>
            <Button>打开弹窗</Button>
          </ModalTrigger>
          <ModalContent overlayClassName="bg-black/35">
            <ModalHeader>
              <ModalTitle>组件配置</ModalTitle>
              <ModalDescription>这里展示 Modal 组件族的完整组合效果。</ModalDescription>
            </ModalHeader>
            <div className="rounded-md bg-muted p-4 text-sm">弹窗主体内容区域</div>
            <ModalFooter>
              <ModalClose asChild>
                <Button variant="outline">关闭</Button>
              </ModalClose>
              <ModalClose asChild>
                <Button>保存配置</Button>
              </ModalClose>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </PreviewCard>

      <PreviewCard
        title="Drawer"
        description="从页面侧边进入的补充任务面板。"
        path="src/components/ui/Drawer"
      >
        <Drawer
          resizable
          title="组件详情"
          description="拖动抽屉左侧边缘调整宽度，也可以聚焦手柄后使用方向键。"
          trigger={<Button variant="outline">打开抽屉</Button>}
        >
          <div className="rounded-md border p-4 text-sm text-muted-foreground">
            这里可以放置组件文档、配置表单或上下文信息。
          </div>
        </Drawer>
      </PreviewCard>

      <PreviewCard
        title="Message"
        description="展示短时、轻量的操作反馈。"
        path="src/components/ui/Message"
      >
        <Space wrap>
          <Button variant="outline" onClick={() => showMessage("操作已完成", { type: "success" })}>
            成功
          </Button>
          <Button variant="outline" onClick={() => showMessage("有新的组件可用")}>
            信息
          </Button>
          <Button
            variant="outline"
            onClick={() => showMessage("部分配置尚未保存", { type: "warning" })}
          >
            警告
          </Button>
          <Button
            variant="outline"
            onClick={() => showMessage("操作失败，请稍后重试。", { type: "error" })}
          >
            错误
          </Button>
        </Space>
      </PreviewCard>

      <PreviewCard
        title="Notification"
        description="支持成功、信息、警告和错误四种通知状态。"
        path="src/components/ui/Notification"
      >
        <Space wrap>
          <Button
            variant="outline"
            className="border-success/30 bg-success/5 text-success hover:bg-success/10 hover:text-success focus-visible:border-success focus-visible:ring-success/30"
            onClick={() => showNotification("更新完成", { type: "success" })}
          >
            成功
          </Button>
          <Button
            variant="outline"
            className="border-info/30 bg-info/5 text-info hover:bg-info/10 hover:text-info focus-visible:border-info focus-visible:ring-info/30"
            onClick={() => showNotification("有新的组件可用", { type: "info" })}
          >
            信息
          </Button>
          <Button
            variant="outline"
            className="border-warning/30 bg-warning/5 text-warning hover:bg-warning/10 hover:text-warning focus-visible:border-warning focus-visible:ring-warning/30"
            onClick={() => showNotification("部分配置尚未保存", { type: "warning" })}
          >
            警告
          </Button>
          <Button
            variant="outline"
            className="border-destructive/30 bg-destructive/5 text-destructive hover:bg-destructive/10 hover:text-destructive focus-visible:border-destructive focus-visible:ring-destructive/30"
            onClick={() =>
              showNotification("更新失败", { type: "error", description: "请稍后重试。" })
            }
          >
            错误
          </Button>
        </Space>
      </PreviewCard>
    </>
  )
}
