import {
  Button,
  Drawer,
  Message,
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
  Notification,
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
  showMessage,
  showNotification,
} from "@/components/ui"
import { PreviewCard } from "./PreviewCard"

export const OverlayPreviews = () => {
  return (
    <>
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
        <Popconfirm title="确认移除这个组件吗？" onConfirm={() => undefined}>
          <Button variant="outline">操作确认</Button>
        </Popconfirm>
      </PreviewCard>

      <PreviewCard
        title="Modal"
        description="用于聚焦处理独立任务的居中弹窗。"
        path="src/components/ui/Modal"
      >
        <Modal>
          <ModalTrigger asChild>
            <Button>打开弹窗</Button>
          </ModalTrigger>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>组件配置</ModalTitle>
              <ModalDescription>这里展示 Modal 组件族的完整组合效果。</ModalDescription>
            </ModalHeader>
            <div className="rounded-md bg-muted p-4 text-sm">弹窗主体内容区域</div>
            <ModalFooter showCloseButton>
              <Button>保存配置</Button>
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
          title="组件详情"
          description="Drawer 适合承载文档、表单或上下文信息。"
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
        <div>
          <Button variant="outline" onClick={() => showMessage("操作已完成")}>
            显示消息
          </Button>
          <Message />
        </div>
      </PreviewCard>

      <PreviewCard
        title="Notification"
        description="展示可关闭且信息更完整的通知。"
        path="src/components/ui/Notification"
      >
        <div>
          <Button
            variant="outline"
            onClick={() =>
              showNotification("组件更新完成", { description: "前端资产已同步最新状态。" })
            }
          >
            显示通知
          </Button>
          <Notification />
        </div>
      </PreviewCard>
    </>
  )
}
