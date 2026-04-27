<template>
  <div class="error-container">
    <!-- 错误图标 -->
    <div class="error-icon">
      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="#f87171" stroke-width="2" />
        <line x1="12" y1="8" x2="12" y2="14" stroke="#ef4444" stroke-width="2" stroke-linecap="round" />
        <circle cx="12" cy="17" r="1" fill="#ef4444" />
      </svg>
    </div>
    
    <!-- 错误文案 -->
    <div class="error-text">
      <h3 class="error-title">{{ errorTitle }}</h3>
      <p class="error-desc">{{ errorDesc }}</p>
    </div>
    
    <!-- 重试按钮 -->
    <button class="retry-btn" @click="handleRetry">
      {{ retryText }}
    </button>
  </div>
</template>

<script setup>
// 自定义属性
defineProps({
  errorTitle: {
    type: String,
    default: '加载失败 😕'
  },
  errorDesc: {
    type: String,
    default: '网络异常或资源加载出错，请重试'
  },
  retryText: {
    type: String,
    default: '重新加载'
  }
})

// 重试事件（向外暴露）
const emit = defineEmits(['retry'])
const handleRetry = () => {
  emit('retry')
}
</script>

<style scoped>
/* 外层容器：全屏居中 */
.error-container {
  width: 100%;
  height: 100%;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 24px;
  background-color: #f8f9fa;
  padding: 20px;
  box-sizing: border-box;
}

/* 错误图标 */
.error-icon {
  color: #ef4444;
  animation: shake 0.5s ease-in-out;
}

/* 错误文案 */
.error-text {
  text-align: center;
  gap: 8px;
  display: flex;
  flex-direction: column;
}

.error-title {
  color: #334155;
  font-size: 20px;
  font-weight: 600;
  margin: 0;
}

.error-desc {
  color: #64748b;
  font-size: 14px;
  margin: 0;
  max-width: 300px;
  line-height: 1.5;
}

/* 重试按钮 */
.retry-btn {
  padding: 10px 24px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(66, 185, 131, 0.2);
}

.retry-btn:hover {
  background-color: #359469;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 185, 131, 0.3);
}

.retry-btn:active {
  transform: translateY(0);
}

/* 错误图标抖动动画 */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

/* 响应式适配 */
@media (max-width: 768px) {
  .error-icon svg {
    width: 60px;
    height: 60px;
  }
  .error-title {
    font-size: 18px;
  }
  .retry-btn {
    padding: 8px 20px;
    font-size: 13px;
  }
}
</style>