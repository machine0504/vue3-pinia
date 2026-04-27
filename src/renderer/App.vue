<template>
  <div>
    <!-- <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <HelloWorld msg="Vite + Vue" /> -->
    <!-- <h1>Vue3 + Vite 开发示例</h1>
    <HelloWorld msg="Hello Vue3 + Vite!" />
    <Counter /> -->
    
        <!-- 2. 推荐：通过 name 跳转（更稳定，path 变化时无需修改） -->
    <!-- <router-link :to="{ name: 'Home' }">首页（name 方式）</router-link>
    <router-link :to="{ name: 'About' }">关于我们（name 方式）</router-link> -->
        <!-- 路由出口：跳转后的页面会渲染到这里 -->
    <router-view></router-view>
  </div>
</template>
<script setup>
// import HelloWorld from './components/HelloWorld.vue'
// // 导入计数器组件
// import Counter from './components/Counter.vue'
import { ref } from 'vue'

const count = ref(0)
</script>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
