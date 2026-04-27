
<script setup>
import { ref } from 'vue'

const count = ref(0)
// 定义方法
const increment = () => {
  count.value++ // ref 定义的变量需通过 .value 访问/修改
}
const decrement = () => {
  count.value--
}
</script>
<template>
  <div class="counter">
    <h3>计数器：{{ count }}</h3>
    <button @click="increment">+1</button>
    <button @click="decrement">-1</button>
  </div>
</template>

<style scoped>
.counter {
  margin: 20px 0;
  padding: 10px;
  border: 1px solid #eee;
}
button {
  margin: 0 5px;
  padding: 5px 10px;
  cursor: pointer;
}
</style>