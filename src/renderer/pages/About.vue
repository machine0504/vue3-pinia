<template>
  <div>
    <h1 @click="toHome">About</h1>
  </div>
  </template>
  <script setup>
  import { useRouter } from 'vue-router'

  const router = useRouter()

  const toHome = () => {
    router.push({ name: 'Home' })
  }
  // 推荐：name + 参数 跳转
const goToUser = () => {
  router.push({
    name: 'User',
    params: { id: 200 } // 传递参数
  })
}

// 带查询参数（?id=300）
const goToAboutWithQuery = () => {
  router.push({
    path: '/about',
    query: { id: 300 } // 查询参数，会拼在 URL 后
  })
}

// 替换历史记录（无返回记录）
const goToAboutReplace = () => {
  router.replace('/about')
}

// 返回上一页
const goBack = () => {
  router.go(-1) // -1 表示上一页，1 表示下一页
}
  </script>