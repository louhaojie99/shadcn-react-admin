import { useId, type FC } from "react"
import {
  Badge,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui"

export type TableAppearanceSettingsProps = {
  /** 表格默认是否展示边框。 */
  bordered: boolean
  /** 更新表格的默认边框。 */
  onBorderChange: (bordered: boolean) => void
}

export const TableAppearanceSettings: FC<TableAppearanceSettingsProps> = (props) => {
  const { bordered, onBorderChange } = props
  const fieldId = useId()

  return (
    <div className="relative h-full space-y-6 overflow-y-auto px-4 py-5 @lg:px-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <label htmlFor={fieldId} className="mb-1 text-sm font-semibold">
            显示表格边框
          </label>
          <p id={`${fieldId}-description`} className="text-sm text-muted-foreground">
            启用后，表格默认显示完整网格边框，设置即时生效。
          </p>
        </div>
        <Switch
          id={fieldId}
          className="mt-0.5"
          aria-describedby={`${fieldId}-description`}
          checked={bordered}
          onCheckedChange={onBorderChange}
        />
      </div>
      <section aria-labelledby={`${fieldId}-preview`}>
        <h3 id={`${fieldId}-preview`} className="mb-3 text-sm font-semibold">
          表格预览
        </h3>
        <Table aria-label="表格样式预览">
          <TableHeader>
            <TableRow className="bg-muted hover:bg-muted">
              <TableHead scope="col">名称</TableHead>
              <TableHead scope="col">分类</TableHead>
              <TableHead scope="col">状态</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Button</TableCell>
              <TableCell>基础组件</TableCell>
              <TableCell>
                <Badge variant="secondary">已发布</Badge>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Table</TableCell>
              <TableCell>数据展示</TableCell>
              <TableCell>
                <Badge variant="outline">待更新</Badge>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </section>
    </div>
  )
}
