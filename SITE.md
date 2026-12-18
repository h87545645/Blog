# Tim’s Dev Notes · 网页博客

目标地址：https://h87545645.github.io/Blog/

## 本地使用

需要 Node.js 22+ 与 npm。在仓库根目录执行：

```bash
npm ci
npm run docs:dev
npm run docs:build
npm run docs:verify
npm run docs:preview
```

## 写新文章

1. 继续在原目录编写 Markdown，已有原文不需要移动。
2. 确认文章、截图及链接不含私密资料。然后在 `site/articles.json` 增加一行：分类 ID、唯一英文 URL slug、原文件路径、标题、摘要。
3. 提交到 main 后，GitHub Actions 自动构建、检查并发布。

`site/categories.json` 管理主题；`scripts/prepare-site.mjs` 只从发布清单读取公开文章，构建副本位于忽略目录 site/content。不复制原仓库附件、脚本或其他文件。文章中原有 GitHub 代码链接保持在 GitHub；已收录文章之间的自有仓库链接转换为网站导航。历史部署记录中涉及凭据或内部地址的文档不纳入发布清单。本文档及私人简历不会被生成进站点。

## 首次启用部署

打开仓库 Settings → Pages → Build and deployment → Source，选择 GitHub Actions。
在 Actions 中查看 Build and deploy blog，必要时运行 workflow_dispatch。
成功后以部署任务显示的 URL 为准。

站点使用 VitePress 1.6.4，内置本地全文搜索（含中文字符和双字分词）、深色模式和移动端布局。原文是历史记录，未重新验证每一条技术方案。
