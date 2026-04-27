// src/api/user.ts
import { request, type ApiResponse } from '@/utils/request'

// 1. 定义接口参数/返回值类型
export interface LoginParams {
  username: string
  password: string
}

export interface UserInfo {
  id: number
  username: string
  avatar: string
  role: string
}

// 2. 登录接口（POST）
export const loginApi = (params: LoginParams) => {
  return request<UserInfo>({
    url: '/user/login',
    method: 'POST',
    data: params
  })
}

// 3. 获取用户信息接口（GET）
export const getUserInfoApi = () => {
  return request<UserInfo>({
    url: '/user/info',
    method: 'GET'
  })
}

// 4. 退出登录接口
export const logoutApi = () => {
  return request<null>({
    url: '/user/logout',
    method: 'POST'
  })
}