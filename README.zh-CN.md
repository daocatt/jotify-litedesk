# Jotify Litedesk

Jotify 生态系统个性化轻量桌面入口。

[English Version](README.md)

## 配置说明

通过修改根目录下的 `config.yaml` 来定制您的网站标题、描述、图标、Logo、友情链接以及文件夹和 App 列表。
1. 将您的自定义 App 图标或 Logo SVG 放入 `assets/` 目录下。
2. 运行 `npm run init` 将配置编译为静态数据并同步图标文件。

## 快速开始

1. 安装依赖：
   ```bash
   npm install
   ```
2. 初始化编译配置：
   ```bash
   npm run init
   ```
3. 运行本地开发服务器：
   ```bash
   npm run dev
   ```

打开浏览器访问 [http://localhost:3000](http://localhost:3000) 即可预览。

## 部署上线

### Vercel
1. 在 Vercel 控制台关联本 Git 仓库。
2. 保持所有设置默认即可（Build Command 与 Output Directory 会被自动配置）。

### Cloudflare Pages
1. 在 Cloudflare 控制台创建 Pages 项目并关联 Git 仓库。
2. 框架预设（Framework Preset）：`Next.js (Static HTML Export)`。
3. 保持其他设置默认即可（Build Command 与 Destination Directory 会被自动配置）。
