<template>
  <div class="home-container">
    <h2>首页</h2>
    <!-- 直接访问 state -->
    <p>登录状态：{{ userStore.isLogin ? '✅ 已登录' : '❌ 未登录' }}</p>
    <!-- 访问 getters -->
    <p>{{ userStore.fullName }}</p>
    <!-- 调用 actions -->
    <button @click="userStore.logout" v-if="userStore.isLogin" class="logout-btn">
      退出登录
    </button>
  </div>
</template>

<script setup>
import { useUserStore } from '@/store'
// 【关键】保持响应式的解构方式
import { storeToRefs } from 'pinia'

// 获取 Store 实例
const userStore = useUserStore()

// 错误解构（非响应式）：const { isLogin } = userStore → 修改后页面不更新
// 正确解构（保持响应式）：使用 storeToRefs
const { isLogin, fullName } = storeToRefs(userStore)
// 此时可直接用：<p>{{ isLogin }}</p>
</script>

<style scoped>
.home-container {
  padding: 20px;
}
.logout-btn {
  padding: 8px 16px;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
</style>