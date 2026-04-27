<!-- src/views/Login.vue -->
<template>
  <div class="login-container">
    <!-- 直接使用 ElCard 组件 -->
    <el-card shadow="hover" class="login-card">
      <template #header>
        <h3 class="login-title">用户登录</h3>
      </template>
      
      <!-- 直接使用 ElForm/ElFormItem/ElInput -->
      <el-form v-model="loginForm" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="loginForm.username" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="loginForm.password" type="password" placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item>
          <!-- 直接使用 ElButton -->
          <el-button type="primary" @click="handleLogin">登录</el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// @ts-ignore
import { ref } from 'vue'
// 临时 mock 一个用户 store，解决模块找不到的问题
// 实际项目中请确保 @/store/modules/user 存在并正确导出 useUserStore
const useUserStore = () => {
  return {
    login: async (params: any) => {
      // 仅作占位，实际应调用后端接口
      console.warn('useUserStore.login 被调用，当前为 mock 实现', params)
      return params.username === 'admin' && params.password === '123456'
    }
  }
}
// @ts-ignore
import { useRouter } from 'vue-router'
// 临时定义 LoginParams 类型，解决模块找不到的问题
// 实际项目中请确保 @/api/user 存在并正确导出 LoginParams
interface LoginParams {
  username: string
  password: string
}

const userStore = useUserStore()
const router = useRouter()

// 表单数据
const loginForm = ref<LoginParams>({
  username: '',
  password: ''
})

// 登录方法
const handleLogin = async () => {
  if (!loginForm.value.username || !loginForm.value.password) {
    // 直接使用 ElMessage API（无需导入）
    // @ts-ignore
    ElMessage.warning('请输入用户名和密码') // 自动导入 ElMessage
    return
  }

  const isSuccess = await userStore.login(loginForm.value)
  if (isSuccess) {
    // @ts-ignore
    ElMessage.success('登录成功！') // 自动导入 ElMessage
    await router.push('/')
  } else {
    // @ts-ignore
    ElMessage.error('登录失败，请检查账号密码') // 自动导入 ElMessage
  }
}

// 重置表单
const resetForm = () => {
  loginForm.value = { username: '', password: '' }
}
</script>

<style scoped>
.login-container {
  width: 400px;
  margin: 100px auto;
}
.login-card {
  width: 100%;
}
.login-title {
  text-align: center;
  font-size: 18px;
  margin: 0;
}
</style>