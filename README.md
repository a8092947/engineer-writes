# engineer-writes

站名（中文）：**寫程式的工程師**  
Repo／GitHub 英文名：`engineer-writes`

匿名向的**個人作品集**與**技術分享**站。內容用 Markdown，版面用 Astro 模板；適合 Git 託管 + Cloudflare Pages 部署。

網域未定。站內不放本名；各作品聯絡方式寫在該作品頁。

## 本機開發

```bash
npm install
npm run dev
```

建置：

```bash
npm run build
npm run preview
```

靜態產出在 `dist/`。

## 目錄結構

```text
content/
  projects/     # 作品介紹（.md）— 公開
  posts/        # 技術分享（.md）— 公開
docs/           # 維護說明（不上站）
templates/      # 給人／AI 的空白填寫模板（不上站）
src/
  layouts/      # 全站版面
  pages/        # 路由
  styles/       # 設計系統（幾乎不為單篇改這裡）
public/         # 靜態資源
```

## 新增內容（複製模板）

| 要新增 | 複製 | 貼到 |
| --- | --- | --- |
| 作品介紹 | `templates/project.md` | `content/projects/<slug>.md` |
| 技術分享 | `templates/post.md` | `content/posts/<slug>.md` |

詳細欄位、禁用事項與 AI 步驟見 **`AGENTS.md`** 與各模板檔內註解。維護教學見 `docs/how-this-site-works.md`（不上站）。

特別區塊（寫成 HTML）：

- `<p class="pull">…</p>`：引言
- `<div class="metric-grid">…</div>`：指標格
- `<div class="outro">…</div>`：結語區

## 給 AI／未來的自己

- 先讀 `AGENTS.md`，再依 `templates/` 填寫。
- **公開內容**只放 `content/**/*.md`；維護說明放 `docs/`，不要發到站上。
- **不要**為了單篇文章複製整頁 HTML 或改亂 `global.css`（除非在做全站改版）。
- 全站品牌是「寫程式的工程師」；GitHub／repo 用 `engineer-writes`；作品 `brand` 可以是各產品自己的名字。
- 不在站上放本名。

## 部署到 Cloudflare Pages

1. 把此專案推到 GitHub／GitLab。
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → 連 repo。
3. 建置設定：

| 項目 | 值 |
| --- | --- |
| Framework preset | Astro（或 None） |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `22`（或相容版本） |

4. 存檔後每次 push 會自動部署。網域之後再在 Pages 綁自訂網域即可。

也可使用 Wrangler 直接上傳 `dist/`，但連 Git 最省事。
