import { redirect, type ActionFunctionArgs } from "react-router"
import { isSignedIn, login } from "@/services/auth"

/** 获取表单字段的字符串值。 */
const getFormField = (data: FormData, key: string): string => {
  return String(data.get(key) ?? "")
}

/** 已登录时跳转到工作台。 */
export const loginLoader = (): Response | null => {
  return isSignedIn() ? redirect("/") : null
}

/** 提交登录表单。 */
export const loginAction = async ({ request }: ActionFunctionArgs): Promise<Response | string> => {
  const data = await request.formData()

  try {
    await login({
      username: getFormField(data, "username"),
      password: getFormField(data, "password"),
      remember: data.has("remember"),
    })
  } catch (error) {
    return error instanceof Error ? error.message : "登录失败，请重试。"
  }

  return redirect("/")
}
