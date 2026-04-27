// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { defineAsyncComponent } from 'vue'
// 导入加载/错误组件（自己创建）
import Loading from '@/components/Loading.vue'
import Error from '@/components/Error.vue'
// 路由规则
const routes = [
    { path: '/login', name: 'Login', component: () => import('@/pages/Login.vue') },
    { path: '/', name: 'Home', component: () => import('@/pages/Home.vue') },
    {
        path: '/about', name: 'About',
        component: defineAsyncComponent({
            // 动态导入组件
            loader: () => import('@/pages/About.vue'),
            // 加载中显示的组件
            loadingComponent: Loading,
            // 加载失败显示的组件
            errorComponent: Error,
            // 加载超时时间（毫秒）
            timeout: 3000
        })
    },
    { path: '/user/:id', name: 'User', component: () => import(/* webpackChunkName: "user" */'@/pages/User.vue') }
]
//进阶用法（优化体验 / 打包策略）
//魔法注释 /* webpackChunkName: "user" */：Vite 兼容该注释，会将这两个组件打包到名为 user.xxx.js 的 chunk 文件中

// 创建路由实例
const router = createRouter({
    history: createWebHistory(),
    routes
})

// 👇 后续所有守卫都配置在这个文件中（全局守卫），或对应路由/组件内
// 全局前置守卫：路由跳转前触发
router.beforeEach((to, from, next) => {
    // to：即将进入的目标路由对象
    // from：当前正要离开的路由对象
    // next：放行/跳转的函数（Router4 中 next 可选，推荐返回路由地址）

    // 模拟登录状态（实际可从 localStorage/pinia 读取）
    const isLogin = localStorage.getItem('token') // 登录后存储 token

    // 白名单：无需登录即可访问的路由
    const whiteList = ['/login']

    // 逻辑：目标路由不在白名单，且未登录 → 跳转到登录页
    if (!whiteList.includes(to.path) && !isLogin) {
        // 方式1（兼容写法）：调用 next 跳转
        next('/login')
        // 方式2（Router4 推荐）：返回路由地址（替代 next）
        // return '/login'
    } else {
        // 已登录/在白名单 → 放行
        next()
        // 或 return true
    }
})
//全局解析守卫
router.beforeResolve(async (to, from) => {
    // 示例：进入 User 页前，预加载用户数据
    if (to.name === 'User') {
        try {
            // 模拟异步请求（实际可调用接口）
            await fetch(`/api/user/${to.params.id}`)
        } catch (error) {
            // 加载失败则跳回首页
            return '/'
        }
    }
})
//全局后置钩子
router.afterEach((to, from) => {
    // 示例：修改页面标题
    const toName = String(to.name || '')
    const fromName = String(from.name || '')
    document.title = toName ? `Vue3 - ${toName}` : 'Vue3 + Vite'
    // 示例：页面跳转埋点
    console.log(`从 ${fromName} 跳转到 ${toName}`)
})
//路由独享守卫（beforeEnter）
// 作用于单个路由，写在路由规则中，优先级高于全局前置守卫（仅对当前路由生效）。



export default router