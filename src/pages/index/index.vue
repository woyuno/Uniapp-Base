<template>
  <view class="page">
    <view class="hero">
      <text class="eyebrow">UniApp Base</text>
      <text class="title">开箱可改的 uni-app 基础脚手架</text>
      <text class="description">
        已预置 Vue 3、Pinia、uview-plus、TypeScript、路径别名和通用样式变量，适合直接开始新项目开发。
      </text>
      <view class="actions">
        <up-button type="primary" text="查看示例页" @click="goDemo" />
      </view>
    </view>

    <view class="section">
      <text class="section-title">默认保留</text>
      <view class="feature-list">
        <view class="feature-card" v-for="item in featureList" :key="item.title">
          <text class="feature-title">{{ item.title }}</text>
          <text class="feature-desc">{{ item.description }}</text>
        </view>
      </view>
    </view>

    <view class="section">
      <text class="section-title">开始开发</text>
      <view class="steps">
        <view class="step" v-for="step in steps" :key="step.index">
          <text class="step-index">{{ step.index }}</text>
          <view class="step-content">
            <text class="step-title">{{ step.title }}</text>
            <text class="step-desc">{{ step.description }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
const featureList = [
  {
    title: '简洁目录结构',
    description: '默认只保留首页、示例页、基础 store 和通用工具目录。'
  },
  {
    title: '统一 UI 基线',
    description: '仅保留 uview-plus 作为默认组件库，避免多套 UI 体系混用。'
  },
  {
    title: '可扩展状态管理',
    description: '保留 Pinia，并提供最小示例 store 作为全局状态组织参考。'
  }
]

const steps = [
  {
    index: '01',
    title: '配置接口地址',
    description: '按需创建环境变量并设置 `VITE_API_BASE_URL`。'
  },
  {
    index: '02',
    title: '新增业务页面',
    description: '在 `src/pages` 下创建页面，并同步更新 `pages.json`。'
  },
  {
    index: '03',
    title: '抽取公共能力',
    description: '将请求、状态、样式变量和通用组件沉淀到基础层。'
  }
]

const goDemo = () => {
  uni.navigateTo({
    url: '/pages/demo/demo'
  })
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  padding: 32rpx;
  background:
    radial-gradient(circle at top right, rgba(30, 136, 229, 0.12), transparent 32%),
    linear-gradient(180deg, #f7fbff 0%, #eef4ff 100%);
}

.hero,
.section {
  background-color: rgba(255, 255, 255, 0.92);
  border: 1rpx solid rgba(30, 136, 229, 0.08);
  border-radius: 28rpx;
  box-shadow: 0 18rpx 60rpx rgba(31, 60, 136, 0.08);
}

.hero {
  padding: 40rpx;
}

.eyebrow {
  display: inline-flex;
  padding: 10rpx 18rpx;
  border-radius: 999rpx;
  background-color: rgba(30, 136, 229, 0.1);
  color: $uni-color-primary;
  font-size: 24rpx;
  margin-bottom: 20rpx;
}

.title {
  display: block;
  font-size: 52rpx;
  line-height: 1.3;
  color: $uni-text-color;
  font-weight: 700;
}

.description {
  display: block;
  margin-top: 20rpx;
  font-size: 28rpx;
  line-height: 1.8;
  color: $uni-text-color-grey;
}

.actions {
  margin-top: 32rpx;
}

.section {
  margin-top: 24rpx;
  padding: 32rpx;
}

.section-title {
  display: block;
  margin-bottom: 24rpx;
  font-size: 34rpx;
  font-weight: 600;
  color: $uni-text-color;
}

.feature-list {
  display: grid;
  gap: 20rpx;
}

.feature-card {
  padding: 24rpx;
  border-radius: 20rpx;
  background-color: #f7fbff;
}

.feature-title {
  display: block;
  font-size: 30rpx;
  font-weight: 600;
  color: $uni-text-color;
}

.feature-desc {
  display: block;
  margin-top: 12rpx;
  font-size: 26rpx;
  line-height: 1.7;
  color: $uni-text-color-grey;
}

.steps {
  display: grid;
  gap: 20rpx;
}

.step {
  display: flex;
  gap: 20rpx;
  align-items: flex-start;
}

.step-index {
  width: 72rpx;
  height: 72rpx;
  line-height: 72rpx;
  text-align: center;
  border-radius: 22rpx;
  background-color: $uni-color-primary;
  color: #fff;
  font-size: 26rpx;
  font-weight: 700;
  flex-shrink: 0;
}

.step-title {
  display: block;
  font-size: 30rpx;
  font-weight: 600;
  color: $uni-text-color;
}

.step-desc {
  display: block;
  margin-top: 8rpx;
  font-size: 26rpx;
  line-height: 1.7;
  color: $uni-text-color-grey;
}
</style>
