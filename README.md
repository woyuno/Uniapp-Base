# uniapp-base-scaffold

一个面向二次开发的 uni-app 基础脚手架，默认保留 Vue 3、Pinia、uview-plus、TypeScript 和通用样式变量。

## 默认约定

- 不保留业务示例、商城路由、分包和 tabBar
- 保留 `Pinia` 作为默认状态管理
- 仅保留 `uview-plus` 作为默认组件库
- 请求工具默认从 `VITE_API_BASE_URL` 读取接口前缀

## 目录说明

```text
src/
├─ pages/
│  ├─ index/       # 默认首页
│  └─ demo/        # 基础用法示例页
├─ store/          # Pinia 示例
├─ utils/          # 通用工具
├─ static/         # 静态资源
├─ App.vue
├─ main.ts
├─ pages.json
└─ uni.scss
```

## 开始使用

1. 安装依赖：`npm install`
2. 如需接口前缀，复制 `.env.example` 并设置 `VITE_API_BASE_URL`
3. 启动 H5：`npm run dev:h5`
4. 新增业务页面后同步更新 `src/pages.json`

## 后续建议

- 将业务状态拆分到 `src/store`
- 将请求封装和鉴权逻辑沉淀到 `src/utils`
- 将业务组件放到 `src/components`
- 根据项目需要再引入 tabBar、分包和平台特性配置
