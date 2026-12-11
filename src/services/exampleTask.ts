import { mockExampleTaskRequest } from "@/mocks/exampleTask"
import { request } from "@/utils/request"
import type * as ApiTypes from "./types"

// 接入后端时移除 transport 配置，保留请求参数和响应类型。
const transport = mockExampleTaskRequest
const endpoint = "/example/tasks"

/** 查询示例任务列表。 */
export const getExampleTaskList = (
  params: ApiTypes.ExampleTaskListParams,
  signal?: AbortSignal,
): Promise<ApiTypes.ExampleTaskListResponse> => {
  return request.get<ApiTypes.ExampleTaskListResponse>(endpoint, {
    params: { ...params },
    signal,
    transport,
  })
}

/** 更新示例任务。 */
export const updateExampleTask = (
  id: string,
  data: ApiTypes.ExampleTaskUpdateData,
): Promise<void> => {
  return request.patch<void>(`${endpoint}/${encodeURIComponent(id)}`, data, { transport })
}

/** 删除示例任务。 */
export const deleteExampleTask = (id: string): Promise<void> => {
  return request.delete<void>(`${endpoint}/${encodeURIComponent(id)}`, { transport })
}
