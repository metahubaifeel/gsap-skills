# GSAP Skills Demo

[![GSAP](https://img.shields.io/badge/GSAP-3.x-0ae448?style=flat-square)](https://gsap.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square)](https://vitejs.dev)

基于 [greensock/gsap-skills](https://github.com/greensock/gsap-skills) 官方最佳实践构建的 **GSAP 学习与演示项目**：包含 **55 个可交互效果** 的图书馆，以及一个完整的 **滚动叙事落地页 Showcase**。

> 本仓库为社区演示项目，与 GreenSock 无官方隶属关系。动画引擎 [GSAP](https://gsap.com) 及其插件遵循 [GreenSock 标准许可](https://gsap.com/community/standard-license/)。

## 在线体验

| 入口 | 说明 |
|------|------|
| **效果图书馆** | 按 API / 插件分类，逐个预览、重播、复制代码 |
| **Motion Crafted Showcase** | 整页滚动动画落地页（Hero、Pin、横向滚动、SVG 等） |

> 在线地址（需先开启 GitHub Pages）：`https://metahubaifeel.github.io/gsap-skills/`（图书馆）与 `.../showcase.html`（Showcase）。

### GitHub Pages 部署（一次性设置）

Workflow 已在 `.github/workflows/pages.yml` 中配置好；若 Actions 报 `Failed to create deployment (status: 404)`，说明 **Pages 尚未在仓库里启用**：

1. 打开 [Settings → Pages](https://github.com/metahubaifeel/gsap-skills/settings/pages)
2. **Build and deployment → Source** 选 **GitHub Actions**（不要选 Deploy from a branch）
3. 回到 [Actions](https://github.com/metahubaifeel/gsap-skills/actions) → **Deploy GitHub Pages** → **Re-run all jobs**

仓库 Settings → Actions → General 里，Workflow permissions 建议设为 **Read and write permissions**。

## 本地运行

```bash
git clone https://github.com/metahubaifeel/gsap-skills.git
cd gsap-skills
npm install
npm run dev
```

| URL | 页面 |
|-----|------|
| http://localhost:5173/ | 效果图书馆（主页） |
| http://localhost:5173/showcase.html | 完整 Showcase |

```bash
npm run build    # 生产构建 → dist/
npm run preview  # 预览构建结果
```

## 项目结构

```
gsap-skills/
├── index.html              # 效果图书馆入口
├── showcase.html           # 完整落地页 Showcase
├── src/
│   ├── library/            # 图书馆：catalog + 55 个 demo 模块
│   │   ├── catalog.js
│   │   ├── main.js
│   │   └── demos/          # core · timeline · scrolltrigger · plugins · utils
│   ├── showcase.js         # Showcase 动画逻辑
│   └── style.css             # Showcase 样式
├── .cursor/skills/         # 官方 gsap-skills 副本（Cursor Agent 用）
├── public/
└── vite.config.js          # 多页构建：main + showcase
```

## 效果图书馆（55 Demos）

| 分类 | Skill | 示例 |
|------|-------|------|
| Core | `gsap-core` | to / from / stagger / matchMedia / autoAlpha |
| Timeline | `gsap-timeline` | position 参数、labels、嵌套、播放控制 |
| ScrollTrigger | `gsap-scrolltrigger` | pin、scrub、batch、横向 containerAnimation |
| Plugins | `gsap-plugins` | SplitText、Flip、DrawSVG、MorphSVG、Draggable… |
| Utils | `gsap-utils` | mapRange、clamp、distribute、pipe |
| Performance | `gsap-performance` | transform vs layout、quickTo |
| 框架 | `gsap-react` | useGSAP 模式说明 + Showcase 入口 |

左侧目录点选，或键盘 `←` `→` 切换，`R` 重播。URL 支持 `#demo-id` 分享，例如 `#flip`、`#st-pin`。

## Showcase 章节

1. Hero（SplitText + ScrambleText）
2. Marquee 插件名滚动
3. Manifesto 文字 reveal
4. Parallax 视差层
5. ScrollTrigger Pin 三卡片叙事
6. 12 格插件特性墙
7. Flip 交互洗牌
8. Journey 五步固定时间轴
9. Testimonials batch 入场
10. 官方推荐代码片段
11. Draggable 横向卡片带
12. 横向滚动 6 面板
13. DrawSVG / MorphSVG / MotionPath
14. 图书馆推广 + FAQ + CTA

## 技术栈

- [GSAP 3](https://gsap.com/docs/v3/) + ScrollTrigger、SplitText、Flip、DrawSVG 等插件（npm 免费安装）
- [Vite 8](https://vitejs.dev/)
-  Vanilla JS（无框架依赖）

## 相关链接

- [GSAP 文档](https://gsap.com/docs/v3/)
- [官方 gsap-skills](https://github.com/greensock/gsap-skills)
- [Agent Skills 规范](https://agentskills.io)

## 许可

- **本仓库源码**：[MIT License](LICENSE) © metahubaifeel
- **GSAP 库与插件**：使用需遵守 [GreenSock Standard License](https://gsap.com/community/standard-license/)（目前全部插件免费，含商业使用）

## 贡献

欢迎 Issue / PR。新 Demo 请遵循 `greensock/gsap-skills` 中的约定（优先 transform、ScrollTrigger 挂顶层、matchMedia 处理 reduced-motion）。

---

**中文说明**：适合作为学习 GSAP 的参考实现，或配合 Cursor 等 AI 工具（`.cursor/skills`）生成更符合规范的动画代码。
