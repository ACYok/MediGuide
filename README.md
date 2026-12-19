# 智引医途 — 医疗导诊小程序

基于 **uni-app（Vue 3 + Vite）** 开发的医疗导诊微信小程序，1 套代码可编译运行至微信小程序与 H5 双端。共 19 个页面与 3 个 tabBar 入口（首页、订单、我的），覆盖 AI 问诊与问诊记录、病例报告上传分析、就诊陪护预约、医院官方挂号页跳转、医院资讯 5 大核心就医模块，其中医院资讯包含医院介绍、位置、可视化与百科 4 个子页面。前端源码位于 `前端代码/test/`，当前仓库仅包含前端代码。

## 功能模块

共 19 个页面与 3 个 tabBar 入口，覆盖以下 10 个功能模块：

| 模块 | 目录 | 说明 |
| --- | --- | --- |
| 首页 | `pages/index` | 自定义导航栏，展示医院入口与主要功能入口 |
| 订单 | `pages/order` | 订单中心（底部 tab，目前为空状态占位） |
| 我的 | `pages/user` | 个人中心（底部 tab），含登录 `login.vue`、注册 `enroll.vue` |
| AI 问诊 | `pages/ai` | 智慧诊疗入口 `index.vue`、问诊记录 `ailist.vue` |
| 报告分析 | `pages/examine` | 上传待分析病例 `index.vue`、`update.vue` |
| 就诊陪护 | `pages/Accompanying` | 陪护服务介绍与预约，含用户协议/隐私条款弹窗 |
| 挂号 | `pages/Registered` | 通过 `web-view` 打开医院官方挂号页，`warning.vue` 为提示页 |
| 医院资讯 | `pages/MoreList` | 医院介绍 `HospitalInformation`、位置 `Location`、可视化 `Visualization`、百科 `Encyclopedia` |
| 协议 | `pages/Agreement` | 用户协议 `user.vue`、隐私条款 `article.vue` |
| 定位 | `pages/location` | 定位页 |

## 技术栈

- uni-app（Vue 3，`manifest.json` 中 `vueVersion: "3"`）
- HBuilderX 内置 uni-app 编译器（Vite）
- UI 组件库：
  - **FirstUI**：`components/firstui/`，通过 `pages.json` 的 `easycom` 规则自动引入，`fui-*` 组件可直接使用
  - **uv-ui**：`uni_modules/uv-*`
  - **uni-ui**：`uni_modules/uni-*`
- 自定义组件（5 个）：`navbar`（自定义标题栏）、`wyb-button`、`cmd-progress`、`UploadDemo`、`fui-bottom-popup`

## 目录结构

```
前端代码/test/
├── App.vue                  # 应用生命周期
├── main.js                  # 应用入口（Vue 3 createSSRApp）
├── manifest.json            # 各平台配置（vueVersion: 3）
├── pages.json               # 页面路由、tabBar、easycom 规则
├── uni.scss                 # 全局 SCSS 变量
├── pages/                   # 业务页面
├── components/              # 自定义组件与 FirstUI 组件
├── uni_modules/             # uni-ui / uv-ui / luyj-steps 等组件模块
├── static/                  # 图片、图标等静态资源
├── utils/index.js           # 工具函数（toast 封装）
└── unpackage/               # HBuilderX 编译输出（dist/dev/mp-weixin）
```

## 运行项目

本项目为 **HBuilderX 类型** 的 uni-app 项目：`node_modules` 为空目录，且没有 `vite.config.js`，根目录的 `package.json` 并非标准依赖清单。**请勿执行 `npm install` / `npm run dev`**，需使用 HBuilderX 编译运行。

### 前置工具

- [HBuilderX](https://www.dcloud.io/hbuilderx.html)（已包含 uni-app 编译器插件 `uniapp-cli-vite`）
- [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)

### 步骤（推荐：运行到微信开发者工具）

1. 打开 HBuilderX，选择 **文件 → 导入 → 从本地目录导入**，导入目录 `前端代码/test`（不是仓库根目录）。
2. 首次运行前配置：
   - HBuilderX：**工具 → 设置 → 运行配置 → 小程序运行配置 → 微信开发者工具路径**，填写微信开发者工具安装目录。
   - 微信开发者工具：**设置 → 安全设置 → 服务端口**，开启服务端口。
3. 选中项目，点击 **运行 → 运行到小程序模拟器 → 微信开发者工具**。HBuilderX 会将代码编译输出到 `unpackage/dist/dev/mp-weixin` 并自动拉起微信开发者工具打开该目录，修改源码后自动重新编译刷新。
4. 在微信开发者工具中扫码登录即可预览。`manifest.json` 中 `mp-weixin.appid` 为空，可使用测试号/游客模式预览；真机调试或发布需填入自己的小程序 AppID。

### 其他运行方式

- **运行到浏览器（H5）**：HBuilderX 中 **运行 → 运行到浏览器 → Chrome**，适合快速查看页面。但项目使用了 `#ifdef MP-WEIXIN` 条件编译和 `web-view` 等小程序特性，部分效果与微信端不一致。
- **微信开发者工具直接导入**：导入 `前端代码/test/unpackage/dist/dev/mp-weixin`，这是仓库中已有的编译产物，可直接预览，但修改源码不会生效，仅适用于查看效果。

## 后端依赖说明

页面本身基本没有网络请求，不启动后端也可以运行。唯一的接口调用位于演示组件 `components/UploadDemo.vue` 中，硬编码了本地上传地址（`http://192.168.31.185:3000/api/upload`），未被业务页面使用。

## 开发注意事项

- 页面路由与 tabBar 集中在 `pages.json`；新增页面需同时在 `pages` 数组中注册。
- `components/firstui/` 下的 `fui-*` 组件由 `easycom` 自动扫描引入，无需手动 import；`uni_modules/` 下的 `uv-*`、`uni-*` 组件同理。
- 订单页目前仅为空状态占位，部分页面数据为静态写死或占位内容，业务逻辑尚未接通真实接口。
- `unpackage/` 为 HBuilderX 编译产物目录，一般无需手工修改。
