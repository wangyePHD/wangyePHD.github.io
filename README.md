# Ye Wang · 个人学术主页

基于 Next.js 15（App Router）+ Tailwind CSS v4 构建的双语个人学术主页，使用静态导出并通过 GitHub Actions 部署到 GitHub Pages。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 生成静态站点到 out/
```

## 目录结构

```
.
├── content/                    # 英文内容（默认语言）
│   ├── config.toml             # 站点/作者/社交链接/导航/i18n 配置
│   ├── about.toml              # 首页 About 区域包含哪些 section
│   ├── bio.md                  # 首屏个人简介
│   ├── research.md             # Research interests
│   ├── news.toml               # 动态（首页默认显示前 4 条）
│   ├── internships.toml        # 实习经历（时间轴）
│   ├── publications.bib        # 论文 BibTeX（中英文共用）
│   └── beyond.toml / beyond.md # Academic Outreach 等补充内容
├── content_zh/                 # 中文内容，缺少文件时回退到 content/
├── src/
│   ├── app/                    # 页面入口（/ 与 /[slug]）和全局样式
│   ├── components/             # home / publications / pages / layout / ui
│   └── lib/                    # 内容读取、BibTeX 解析、i18n、主题/语言 store
├── public/
│   ├── images/                 # 头像、实习公司 logo 等
│   ├── papers/                 # 论文缩略图（bib 中 preview 字段指向这里）
│   ├── profile/Ye_CV.pdf       # 简历（首屏 CV 链接）
│   └── projects/               # 论文项目页静态资源
├── journal/                    # 旧版 journal 源文件（保留）
└── .github/workflows/deploy.yml # 构建并部署到 GitHub Pages
```

## 常见修改

- **个人信息 / 社交链接 / CV**：编辑 `content/config.toml` 的 `[social]`（`cv = "/profile/Ye_CV.pdf"`）和 `[site]`、`[author]`。
- **中英文内容**：英文改 `content/`，中文改 `content_zh/`；未提供中文文件时自动回退英文。论文只维护 `content/publications.bib` 一份。
- **添加论文**：在 `content/publications.bib` 新增条目。常用字段：
  - `title` / `author`（作者名后加 `#` 表示共同一作，加 `*` 表示通讯作者；站主姓名自动高亮）
  - `journal` / `booktitle` / `year` / `month`
  - `preview = {xxx.png}`（文件放在 `public/papers/`）
  - `description`（摘要/简介）、`pdf`、`arxiv`、`project`、`dataset`、`demo`、`code`、`contrib`、`keywords`
  - 预印本用 `@misc`，类型会自动识别为 Preprint
- **动态**：编辑 `content/news.toml`（及 `content_zh/news.toml`），每条包含 `date`（`YYYY-MM`）和 `content`。
- **实习经历**：编辑 `content/internships.toml`（及中文版），每条支持 `title`、`team`、`subtitle`、`date`、`image`、`content`、`tags`。
- **Research / Outreach**：直接修改对应 Markdown 文件。
- **简历 PDF**：替换 `public/profile/Ye_CV.pdf` 即可。

## 交互与样式

- 默认浅色/深色跟随系统，右上角按钮可在浅色/深色间切换；选择保存在 `localStorage`。
- 语言选择由 `content/config.toml` 的 `[i18n]` 控制，中文/English 切换结果保存在 `localStorage`。
- 全局配色变量与内容排版样式在 `src/app/globals.css`。

## 部署

推送 `master` 分支后，`.github/workflows/deploy.yml` 会自动执行 `npm install` + `npm run build`，并将 `out/` 发布到 GitHub Pages（Settings → Pages 需设置为 GitHub Actions）。本地 `out/` 不需要提交。
