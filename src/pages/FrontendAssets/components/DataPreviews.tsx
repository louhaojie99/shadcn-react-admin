import { useState } from "react"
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
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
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

export const DataPreviews = () => {
  const [submittedPhone, setSubmittedPhone] = useState("")
  const [pagination, setPagination] = useState({ page: 1, pageSize: 10 })
  const form = useForm<PreviewFormValues>({
    defaultValues: { phone: "" },
    mode: "onBlur",
  })
  const phoneError = form.formState.errors.phone

  return (
    <>
      <PreviewCard
        title="Form"
        description="手机号校验提供字段级错误提示。"
        path="src/components/ui/Form"
      >
        <Form {...form}>
          <form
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
          </form>
        </Form>
      </PreviewCard>

      <PreviewCard
        title="Table"
        description="完整展示表头、表体、状态单元格、说明和汇总行。"
        path="src/components/ui/Table"
      >
        <Table>
          <TableCaption>当前组件资产状态</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>名称</TableHead>
              <TableHead>分类</TableHead>
              <TableHead className="text-right">状态</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {componentRows.map((component) => (
              <TableRow key={component.name}>
                <TableCell className="font-medium">{component.name}</TableCell>
                <TableCell>{component.type}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={component.status === "稳定" ? "secondary" : "outline"}>
                    {component.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2}>组件总数</TableCell>
              <TableCell className="text-right">{componentRows.length}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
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
