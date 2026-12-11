import { useState } from "react"
import { AsyncButton } from "@/components/AsyncButton"
import {
  Badge,
  Button,
  Checkbox,
  DatePicker,
  Divider,
  Image,
  Input,
  InputNumber,
  Radio,
  RadioGroup,
  Segmented,
  Skeleton,
  Space,
  Spin,
  Steps,
  Switch,
  Tabs,
  Tag,
  Upload,
} from "@/components/ui"
import reactLogo from "@/assets/icons/react.svg"
import { sleep } from "@/utils/sleep"
import { PreviewCard } from "./PreviewCard"

const tabs = [
  { value: "preview", label: "预览", content: "组件最终呈现效果" },
  { value: "usage", label: "用法", content: "通过 Props 组合组件能力" },
]

const segmentOptions = [
  { value: "desktop", label: "桌面端" },
  { value: "mobile", label: "移动端" },
]

const stepItems = [
  { key: "base", title: "基础信息" },
  { key: "detail", title: "详细配置" },
  { key: "done", title: "完成" },
]

export const FoundationPreviews = () => {
  const [showTag, setShowTag] = useState(true)
  return (
    <>
      <PreviewCard
        title="Button"
        description="展示常用按钮层级与状态。"
        path="src/components/ui/Button"
      >
        <Space wrap size={8}>
          <Button>主要按钮</Button>
          <Button variant="secondary">次要按钮</Button>
          <Button variant="outline">描边按钮</Button>
          <Button variant="ghost">幽灵按钮</Button>
        </Space>
      </PreviewCard>

      <PreviewCard
        title="AsyncButton"
        description="Promise 执行期间自动展示加载状态。"
        path="src/components/AsyncButton"
      >
        <AsyncButton onClick={() => sleep(800)}>执行异步操作</AsyncButton>
      </PreviewCard>

      <PreviewCard
        title="Badge"
        description="用于紧凑的状态和分类标识。"
        path="src/components/ui/Badge"
      >
        <Space wrap size={8}>
          <Badge>默认</Badge>
          <Badge variant="secondary">已发布</Badge>
          <Badge variant="outline">草稿</Badge>
          <Badge variant="destructive">异常</Badge>
        </Space>
      </PreviewCard>

      <PreviewCard
        title="Tag"
        description="展示普通标签与可移除标签。"
        path="src/components/ui/Tag"
      >
        <Space wrap size={8}>
          {showTag ? (
            <Tag onClose={() => setShowTag(false)} closeLabel="移除 React 标签">
              React
            </Tag>
          ) : (
            <Button variant="link" size="xs" onClick={() => setShowTag(true)}>
              恢复 React 标签
            </Button>
          )}
          <Tag>TypeScript</Tag>
        </Space>
      </PreviewCard>

      <PreviewCard
        title="Checkbox"
        description="用于独立的布尔选择。"
        path="src/components/ui/Checkbox"
      >
        <label className="flex items-center gap-2 text-sm">
          <Checkbox defaultChecked />
          接收通知
        </label>
      </PreviewCard>

      <PreviewCard
        title="Radio"
        description="用于互斥选项的单选分组。"
        path="src/components/ui/Radio"
      >
        <RadioGroup defaultValue="light" className="flex gap-4">
          <label className="flex items-center gap-2 text-sm">
            <Radio value="light" />
            浅色
          </label>
          <label className="flex items-center gap-2 text-sm">
            <Radio value="dark" />
            深色
          </label>
        </RadioGroup>
      </PreviewCard>

      <PreviewCard
        title="Switch"
        description="用于立即生效的开关设置。"
        path="src/components/ui/Switch"
      >
        <label className="flex items-center gap-2 text-sm">
          <Switch defaultChecked />
          自动保存
        </label>
      </PreviewCard>

      <PreviewCard
        title="Input"
        description="文本与密码输入的基础样式。"
        path="src/components/ui/Input"
      >
        <div className="grid w-full gap-3 sm:grid-cols-2">
          <Input aria-label="项目名称" placeholder="项目名称" />
          <Input.Password aria-label="访问密码" defaultValue="react-admin" />
        </div>
      </PreviewCard>

      <PreviewCard
        title="InputNumber"
        description="只接收数值的输入控件。"
        path="src/components/ui/InputNumber"
      >
        <InputNumber className="max-w-64" aria-label="组件数量" defaultValue={24} min={0} />
      </PreviewCard>

      <PreviewCard
        title="DatePicker"
        description="支持手动输入、日历选取与快捷回填今天。"
        path="src/components/ui/DatePicker"
      >
        <DatePicker className="max-w-64" aria-label="发布日期" defaultValue="2026-12-07" />
      </PreviewCard>

      <PreviewCard
        title="Segmented"
        description="在少量同层选项之间快速切换。"
        path="src/components/ui/Segmented"
      >
        <Segmented aria-label="设备类型" options={segmentOptions} defaultValue="desktop" />
      </PreviewCard>

      <PreviewCard
        title="Tabs"
        description="组织同一上下文中的分区内容，支持默认与下划线两种样式。"
        path="src/components/ui/Tabs"
      >
        <div className="grid w-full gap-5">
          <Tabs label="组件说明" items={tabs} defaultValue="preview" />
          <Tabs label="下划线标签" items={tabs} variant="underline" defaultValue="preview" />
        </div>
      </PreviewCard>

      <PreviewCard
        title="Steps"
        description="展示任务流程与当前进度。"
        path="src/components/ui/Steps"
      >
        <Steps className="w-full" current={1} items={stepItems} />
      </PreviewCard>

      <PreviewCard title="Spin" description="表示短时间的加载状态。" path="src/components/ui/Spin">
        <Space>
          <Spin />
          <span className="text-sm">正在加载组件</span>
        </Space>
      </PreviewCard>

      <PreviewCard
        title="Skeleton"
        description="在内容加载前保留布局空间。"
        path="src/components/ui/Skeleton"
      >
        <div className="grid w-full gap-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton asChild className="h-10 w-full">
            <span />
          </Skeleton>
        </div>
      </PreviewCard>

      <PreviewCard
        title="Divider"
        description="分隔两个相邻的内容区域。"
        path="src/components/ui/Divider"
      >
        <div className="w-full text-sm">
          <p>基础信息</p>
          <Divider className="my-4" />
          <p className="text-muted-foreground">扩展信息</p>
        </div>
      </PreviewCard>

      <PreviewCard
        title="Space"
        description="统一管理相邻元素之间的间距。"
        path="src/components/ui/Space"
      >
        <Space wrap size={12}>
          <Badge variant="outline">React</Badge>
          <Badge variant="outline">TypeScript</Badge>
          <Badge variant="outline">Tailwind CSS</Badge>
        </Space>
      </PreviewCard>

      <PreviewCard
        title="Space.Compact"
        description="支持横向或纵向紧凑排列的组合控件。"
        path="src/components/ui/Space/SpaceCompact.tsx"
      >
        <div className="grid w-full gap-3">
          <Space.Compact className="flex w-full">
            <Input aria-label="搜索关键词" placeholder="搜索关键词" />
            <Button variant="outline">搜索</Button>
          </Space.Compact>
          <Space.Compact direction="vertical" className="w-fit">
            <Button variant="outline">上一项</Button>
            <Button variant="outline">下一项</Button>
          </Space.Compact>
        </div>
      </PreviewCard>

      <PreviewCard
        title="Image"
        description="支持图片展示与点击预览。"
        path="src/components/ui/Image"
      >
        <div className="flex h-24 w-28 items-center justify-center rounded-md border bg-muted/40">
          <Image
            preview
            src={reactLogo}
            alt="React 标志"
            width="64"
            height="58"
            className="h-14 w-16"
          />
        </div>
      </PreviewCard>

      <PreviewCard
        title="Upload"
        description="通过简洁按钮触发原生文件选择。"
        path="src/components/ui/Upload"
      >
        <Upload accept="image/*">上传图片</Upload>
      </PreviewCard>
    </>
  )
}
