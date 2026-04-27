<template>
  <div class="loading-container">
    <!-- 加载圆环动画 -->
    <div class="loading-spinner">
      <div class="spinner"></div>
    </div>
    <!-- 加载文字（呼吸动效） -->
    <p class="loading-text">{{ loadingText }}</p>
  </div>
</template>

<script setup>
// 可自定义加载文字
defineProps({
  loadingText: {
    type: String,
    default: '正在加载中...'
  }
})
</script>

<style scoped>
/* 外层容器：全屏居中 */
.loading-container {
  width: 100%;
  height: 100%;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
  background-color: #f8f9fa;
}

/* 旋转圆环 */
.loading-spinner {
  width: 60px;
  height: 60px;
  position: relative;
}

.spinner {
  width: 100%;
  height: 100%;
  border: 4px solid #e5f0f9;
  border-top: 4px solid #42b983; /* Vue 绿 */
  border-radius: 50%;
  animation: spin 1s linear infinite;
  position: absolute;
  top: 0;
  left: 0;
}

/* 圆环渐变优化（可选） */
.spinner::after {
  content: '';
  position: absolute;
  top: -4px;
  left: -4px;
  right: -4px;
  bottom: -4px;
  border: 4px solid transparent;
  border-top: 4px solid #359469;
  border-radius: 50%;
  animation: spin 1.5s linear infinite;
  opacity: 0.6;
}

/* 加载文字：呼吸动效 */
.loading-text {
  color: #64748b;
  font-size: 16px;
  font-weight: 400;
  margin: 0;
  animation: breathe 2s ease-in-out infinite;
}

/* 旋转动画 */
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 呼吸动画 */
@keyframes breathe {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

/* 响应式适配 */
@media (max-width: 768px) {
  .loading-spinner {
    width: 50px;
    height: 50px;
  }
  .loading-text {
    font-size: 14px;
  }
}
</style>