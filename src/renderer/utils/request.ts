// src/utils/request.ts
import axios, { 
  type AxiosInstance, 
  type InternalAxiosRequestConfig, 
  type AxiosResponse,
  type AxiosError,
  type AxiosRequestConfig
} from 'axios'
import { useUserStore } from '@/store/modules/user' // 导入 Pinia 的用户 Store

// 1. 定义响应数据的通用类型（后端返回格式需和后端对齐）
export interface ApiResponse<T = any> {
  code: number // 状态码（如 200 成功，401 未登录）
  message: string // 提示信息
  data: T // 业务数据（泛型，适配不同接口）
}

// 2. 创建 Axios 实例
const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // 环境变量（Vite 专属）
  timeout: 10000, // 请求超时
  headers: {
    'Content-Type': 'application/json;charset=utf-8'
  }
})

// 3. 请求拦截器：添加 Token、处理请求头
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 获取用户 Store 的 Token
    const userStore = useUserStore()
    if (userStore.token && config.headers) {
      config.headers.Authorization = `Bearer ${userStore.token}` // JWT 格式
    }
    return config
  },
  (error: AxiosError) => {
    // 请求错误预处理
    console.error('请求错误：', error)
    return Promise.reject(error)
  }
)

// 4. 响应拦截器：统一处理响应/错误
service.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const res = response.data
    // 业务错误：非 200 状态码（根据后端规则调整）
    if (res.code !== 200) {
      // 401：未登录/Token 过期，跳转到登录页
      if (res.code === 401) {
        const userStore = useUserStore()
        userStore.logout() // 清空登录状态
        window.location.href = '/login' // 强制跳转
      }
      // 提示错误信息
      alert(res.message || '请求失败')
      return Promise.reject(res)
    }
    // 成功：只返回业务数据（简化组件使用）
    return res.data
  },
  (error: AxiosError) => {
    // 网络错误/超时等系统错误
    console.error('响应错误：', error)
    alert(error.message || '网络异常，请重试')
    return Promise.reject(error)
  }
)

// 5. 封装通用请求方法（增强类型提示）
export const request = <T = any>(config: AxiosRequestConfig): Promise<T> => {
  return service(config) as Promise<T>
}

export default service