# Fantasy Blacksmith Simulator Guide（Astro + pnpm 版）

词根：`Fantasy Blacksmith Simulator`（CozyPlay 开发、Polden Publishing 发行的 PC 游戏，2026-12-03 在 Steam 发售，app 4461460）。注意不要与 2019 年的另一款游戏 `Fantasy Blacksmith`（Heaven Brotherhood）混淆。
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
| `/` | fantasy blacksmith simulator, fantasy blacksmith simulator guide / wiki | `src/pages/index.astro` |
| `/beginner-guide/` | fantasy blacksmith simulator guide / tips / walkthrough / how to start | `src/content/guides/beginner-guide.md` |
| `/crafting/` | fantasy blacksmith simulator crafting / stations / weapons / armor / bow / jewelry / recipes | `src/content/guides/crafting.md` |
| `/materials/` | fantasy blacksmith simulator iron / mithril / orichalcum / astral fragments / reagents | `src/content/guides/materials.md` |
| `/enchanting/` | fantasy blacksmith simulator enchanting / enchantment station / reputation | `src/content/guides/enchanting.md` |
| `/demo-and-playtest/` | fantasy blacksmith simulator demo / playtest / demo coop / early access | `src/content/guides/demo-and-playtest.md` |
| `/co-op/` | fantasy blacksmith simulator co op / multiplayer / how to invite friends / crossplay / demo coop | `src/content/guides/co-op.md` |
| `/forge-level-and-helpers/` | fantasy blacksmith simulator forge level / quality / legendary / dwarf assistants / enchanting | `src/content/guides/forge-level-and-helpers.md` |
| `/locations/` | fantasy blacksmith simulator mine / orichalcum / moonshard / elderleaf forest / nightbloom | `src/content/guides/locations.md` |
| `/achievements/` | fantasy blacksmith simulator achievements | `src/content/guides/achievements.md` |
| `/release-date-price-platforms/` | fantasy blacksmith simulator release date / price / platforms / ps5 / xbox / switch / console / steam / review | `src/content/guides/release-date-price-platforms.md` |
| `/fixes/` | fantasy blacksmith simulator il2cpp / mp deactivated / stutter / rebinding keys / fix | `src/content/guides/fixes.md` |
| `/shop-and-workers/` | fantasy blacksmith simulator assistant not working / prospector / thief / goblins / furniture | `src/content/guides/shop-and-workers.md` |
| `/il2cpp-crash-fix/` | fantasy blacksmith simulator failed to load il2cpp / gameassembly.dll / crash fix | `src/content/guides/il2cpp-crash-fix.md` |
| `/coop-multiplayer-error-fix/` | fantasy blacksmith simulator mp deactivated / co-op error / cant join | `src/content/guides/coop-multiplayer-error-fix.md` |
| `/enchanting-level-1-guide/` | fantasy blacksmith simulator weave level 1 enchantment / enchanting module | `src/content/guides/enchanting-level-1-guide.md` |
| `/dwarf-assistants-not-working-fix/` | fantasy blacksmith simulator dwarf assistant not working / beer / kazgar | `src/content/guides/dwarf-assistants-not-working-fix.md` |
| `/astral-fragments-guide/` | fantasy blacksmith simulator astral fragments / celestial helm | `src/content/guides/astral-fragments-guide.md` |
| `/faq/` | fantasy blacksmith simulator warehouse bug / does it use ai / forging not working / il2cpp / steam deck / controller | `src/pages/faq.astro` |

旧游戏页面 `/furnace-and-coke/`、`/damascus-guide/`、`/money-and-reputation/` 已删除，在 `public/_redirects` 里设了 301 跳转（Cloudflare Pages / Netlify 适用）。

内容来源：Steam 商店页、成就页（2026-12-05 抓取，35 个成就中抓到 26 个）、Steam 讨论区。尚未实机逐步验证，各页 `reviewNote` 已注明。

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

## 待补充核对的内容

- 游戏内全量配方与商店价格表（目前部分数值源自社区 Wiki `gamecodex.pro` 1.0.1，待实机复核）
- 35 个成就中的其余未抓取成就（2026-12-05 已抓取 26 个）
- 声望具体获取公式与后续版本更新日志（`1.0.3+`）
