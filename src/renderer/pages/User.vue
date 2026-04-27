<template>
    <div>
        <h1 @click="toHome">User</h1>
    </div>
</template>
<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const toHome = () => {
  router.push({ name: 'Home' })
}
</script>
