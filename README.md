# Fantasy Blacksmith Guide（Astro + pnpm 版）

词根：`Fantasy Blacksmith`（Heaven Brotherhood 开发、GrabTheGames 发行的 PC 游戏，2019 年上架 Steam）。
使用 **Astro 5（纯静态输出）+ Content Collections + `@astrojs/sitemap`** 构建，由 `pnpm` 管理依赖，构建产物 `dist/` 可直接部署到 Cloudflare Pages、Netlify、Vercel 或任意静态托管。

## 目录结构

```text
├── astro.config.mjs            # 配置 site 域名、directory 输出格式与 sitemap
├── src/
│   ├── content.config.ts       # 攻略集合 Zod 校验规则
│   ├── content/guides/         # Markdown 攻略内容（扩词只需新增 .md）
│   ├── components/             # Header、Footer、ForgeChecklist（含交互脚本）
│   ├── layouts/                # BaseLayout（canonical / JSON-LD）、GuideLayout
│   ├── pages/                  # index.astro、[slug].astro、faq.astro、404.astro、robots.txt.ts
│   └── styles/global.css       # 全局样式（冷钢灰 + 锻造热色阶）
└── dist/                       # `pnpm build` 生成的纯静态输出目录
```

## 页面与关键词映射

| URL | 目标关键词簇 | 来源文件 |
|---|---|---|
| `/` | fantasy blacksmith, fantasy blacksmith guide | `src/pages/index.astro` |
| `/beginner-guide/` | fantasy blacksmith guide / walkthrough / how to make a sword / tips | `src/content/guides/beginner-guide.md` |
| `/furnace-and-coke/` | fantasy blacksmith furnace / coke / smelting | `src/content/guides/furnace-and-coke.md` |
| `/damascus-guide/` | fantasy blacksmith damascus / alchemy table | `src/content/guides/damascus-guide.md` |
| `/money-and-reputation/` | fantasy blacksmith money / reputation / best sword / achievements | `src/content/guides/money-and-reputation.md` |
| `/faq/` | fantasy blacksmith bugs / physics / assembly table / cheats / vs simulator | `src/pages/faq.astro` |

## 常用命令（pnpm）

```powershell
# 首次拉取项目或新增依赖
pnpm install

# 本地开发预览
pnpm dev

# 构建生产静态文件到 dist/
pnpm build

# 本地预览构建产物
pnpm preview
```

## 新增攻略页（扩词流程）

1. 在 `src/content/guides/` 下新建 `<slug>.md`，按 `src/content.config.ts` 填写 frontmatter（`title`、`seoTitle`、`breadcrumbLabel`、`description`、`indexTitle`、`indexSummary`、`order`、`shortVersion`、`reviewNote`、`nextReads`）。
2. 如需被其他页面锚点引用（如 `/new-guide/#section`），在 Markdown 中使用 `<h2 id="section">...</h2>`。
3. 运行 `pnpm build`，路由 `/<slug>/`、首页索引、绝对路径 `canonical` 以及 `sitemap-index.xml` / `sitemap-0.xml` 会自动生成。

## 上线前必须做

1. **域名配置**：`astro.config.mjs` 中已配置 `site: 'https://fantasyblacksmithsimulator.wiki'`，`canonical`、JSON-LD、`sitemap-index.xml` 与 `robots.txt` 会自动同步输出该域名。
2. **用实际游戏核对内容**：页面内容来自社区攻略摘要，暂未在当前版本实测。核对后补上原创截图（并写 alt 文本），再更新各页 `reviewNote`。
3. **验证关键词**：核对 Google Trends（7/30/90 天）、自动补全 A–Z、核心词与 2–3 个长尾词前十结果，按需增删内容。

## 未写入、等实测后再加的内容

- 金属、价格和利润表（目前没有可靠数值，所以没写）
- 完整成就清单
- 大马士革的具体倒入量（社区说法不一，例如“7-7-7”，尚未验证）
- 地点与声望解锁门槛
