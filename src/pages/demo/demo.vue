<template>
  <view class="page">
    <view class="card">
      <text class="title">示例页</text>
      <text class="desc">这个页面展示脚手架默认保留的状态管理、组件库和请求工具的接入方式。</text>
    </view>

    <view class="card">
      <text class="block-title">Pinia 示例</text>
      <text class="counter">当前计数：{{ count }}</text>
      <view class="action-row">
        <up-button size="small" text="重置" @click="reset" />
        <up-button type="primary" size="small" text="加一" @click="increment" />
      </view>
    </view>

    <view class="card">
      <text class="block-title">请求工具占位</text>
      <text class="request-text">默认从环境变量读取接口前缀：{{ baseURLText }}</text>
      <text class="request-tip">按需在项目根目录创建 `.env` 文件并设置 `VITE_API_BASE_URL`。</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import { useCounterStore } from '@/store/counter'
import { httpBaseURL } from '@/utils/http'

const counterStore = useCounterStore()

const count = computed(() => counterStore.count)
const baseURLText = computed(() => httpBaseURL || '未设置')

const increment = () => {
  counterStore.increment()
}

const reset = () => {
  counterStore.reset()
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  padding: 32rpx;
}

.card {
  padding: 32rpx;
  background-color: #fff;
  border-radius: 24rpx;
  box-shadow: 0 16rpx 40rpx rgba(15, 23, 42, 0.06);
}

.card + .card {
  margin-top: 24rpx;
}

.title,
.block-title {
  display: block;
  color: $uni-text-color;
  font-weight: 600;
}

.title {
  font-size: 40rpx;
}

.block-title {
  font-size: 32rpx;
}

.desc,
.request-text,
.request-tip,
.counter {
  display: block;
  margin-top: 14rpx;
  font-size: 26rpx;
  line-height: 1.7;
  color: $uni-text-color-grey;
}

.action-row {
  display: flex;
  gap: 16rpx;
  margin-top: 24rpx;
}
</style>
