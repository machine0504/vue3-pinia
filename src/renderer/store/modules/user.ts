// src/store/modules/user.ts
import { defineStore } from 'pinia'
import type { LoginParams, UserInfo } from '@/api/user' // 导入 TS 类型
import { loginApi, getUserInfoApi, logoutApi } from '@/api/user' // 导入 API

// 定义 State 类型
interface UserState {
  token: string
  userInfo: UserInfo | null // 用接口约束用户信息类型
  isLogin: boolean
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({ // 显式指定 State 类型
    token: '',
    userInfo: null,
    isLogin: false
  }),

  getters: {
    // 带类型的 getter
    fullName: (state): string => {
      return state.isLogin && state.userInfo ? `欢迎：${state.userInfo.username}` : '未登录'
    },
    isAdmin: (state): boolean => {
      return state.isLogin && state.userInfo?.role === 'admin'
    }
  },

  actions: {
    // 登录操作（TS 类型约束参数和返回值）
    async login(params: LoginParams): Promise<boolean> {
      try {
        // 调用封装的 API，获取类型化的返回值
        const userInfo = await loginApi(params)
        // 更新 State
        this.token = userInfo.id.toString() // 示例：用用户 ID 作为 Token
        this.userInfo = userInfo
        this.isLogin = true
        return true
      } catch (error) {
        console.error('登录失败：', error)
        return false
      }
    },

    // 获取用户信息
    async fetchUserInfo(): Promise<boolean> {
      try {
        const userInfo = await getUserInfoApi()
        this.userInfo = userInfo
        return true
      } catch (error) {
        this.logout() // 获取失败则退出登录
        return false
      }
    },

    // 退出登录
    async logout(): Promise<void> {
      try {
        await logoutApi() // 调用退出登录接口
      } finally {
        // 无论接口是否成功，都清空状态
        this.$reset()
      }
    }
  },

  // 持久化配置
  persist: {
    key: 'user_store',
    storage: localStorage,
    pick: ['token', 'userInfo', 'isLogin']
  }
})