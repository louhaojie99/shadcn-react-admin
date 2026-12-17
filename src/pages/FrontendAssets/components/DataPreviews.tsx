import { useState } from "react"
import type { ColumnDef } from "@tanstack/react-table"
import { useForm } from "react-hook-form"
import {
  Badge,
  Button,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Pagination,
  Table,
  TableCell,
  TableRow,
  useTable,
} from "@/components/ui"
import { PreviewCard } from "./PreviewCard"

type PreviewFormValues = {
  /** 手机号码。 */
  phone: string
}

const componentRows = [
  { name: "Button", type: "基础组件", status: "稳定" },
  { name: "Modal", type: "反馈组件", status: "稳定" },
  { name: "Table", type: "数据展示", status: "维护中" },
]

const componentColumns: ColumnDef<(typeof componentRows)[number]>[] = [
  { accessorKey: "name", header: "名称", meta: { cellClassName: "font-medium" } },
  { accessorKey: "type", header: "分类" },
  {
    accessorKey: "status",
    header: "状态",
    cell: ({ row }) => {
      const { status } = row.original

      return <Badge variant={status === "稳定" ? "secondary" : "outline"}>{status}</Badge>
    },
    meta: { headerClassName: "text-right", cellClassName: "text-right" },
  },
]

export const DataPreviews = () => {
  const [submittedPhone, setSubmittedPhone] = useState("")
  const [pagination, setPagination] = useState({ page: 1, pageSize: 10 })
  const form = useForm<PreviewFormValues>({
    defaultValues: { phone: "" },
    mode: "onBlur",
  })
  const phoneError = form.formState.errors.phone
  const table = useTable({
    data: componentRows,
    columns: componentColumns,
    getRowId: (row) => row.name,
    enableSorting: false,
  })

  return (
    <>
      <PreviewCard
        title="Form"
        description="手机号校验提供字段级错误提示。"
        path="src/components/ui/Form"
      >
        <Form
          form={form}
          className="grid w-full gap-4"
          noValidate
          onSubmit={form.handleSubmit(({ phone }) => setSubmittedPhone(phone))}
        >
          <FormField
            control={form.control}
            name="phone"
            rules={{
              required: "请输入手机号",
              pattern: {
                value: /^1[3-9]\d{9}$/,
                message: "请输入有效的 11 位中国大陆手机号",
              },
            }}
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor="preview-phone">手机号</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    id="preview-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="请输入手机号"
                  />
                </FormControl>
                <FormDescription>请输入 11 位中国大陆手机号，例如 13812345678。</FormDescription>
                <FormMessage role="alert" />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-fit">
            提交校验
          </Button>
          {submittedPhone && !phoneError && (
            <p role="status" className="text-sm text-secondary-foreground">
              手机号 {submittedPhone} 校验通过。
            </p>
          )}
        </Form>
      </PreviewCard>

      <PreviewCard
        title="Table"
        description="完整展示表头、表体、状态单元格、说明和汇总行。"
        path="src/components/ui/Table"
      >
        <Table
          table={table}
          caption="当前组件资产状态"
          footer={
            <TableRow>
              <TableCell colSpan={2}>组件总数</TableCell>
              <TableCell className="text-right">{componentRows.length}</TableCell>
            </TableRow>
          }
        />
      </PreviewCard>
      <PreviewCard
        title="Pagination"
        description="受控分页，支持页码切换、修改每页条数和指定页跳转。"
        path="src/components/ui/Pagination"
        fullWidth
      >
        <div className="w-full min-w-0">
          <Pagination
            {...pagination}
            total={137}
            onPageChange={(page) => setPagination((current) => ({ ...current, page }))}
            onPageSizeChange={(pageSize) => setPagination({ page: 1, pageSize })}
          />
        </div>
      </PreviewCard>
    </>
  )
}
