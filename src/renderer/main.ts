import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
// 导入路由
import router from './router'
// 导入状态管理
import { createPinia } from 'pinia' // 导入 Pinia
// 导入持久化插件
import persist from 'pinia-plugin-persistedstate'
// 1. 创建 Pinia 实例
const pinia = createPinia()
pinia.use(persist)

createApp(App).use(router).use(pinia).mount('#app')
