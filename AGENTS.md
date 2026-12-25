## 站點身分

- 站名（中文，站上顯示）：**寫程式的工程師**
- Repo／GitHub 英文名：`engineer-writes`（中文不宜當 GitHub repo 名時用這個）
- **不要**在站上或內容中寫作者本名
- 各作品可有自己的網域；本站網域未定，勿擅自編造正式網域
- 聯絡方式寫在各作品結語（若使用者有提供）；沒給就不要捏造信箱

## 新增／改寫內容（優先讀這個）

內容只放 Markdown，版面已有模板。日常任務應只動 `content/`。

| 類型 | 空白模板 | 輸出位置 | 網址 |
| --- | --- | --- | --- |
| 作品介紹 | `templates/project.md` | `content/projects/<slug>.md` | `/projects/<slug>/` |
| 技術分享 | `templates/post.md` | `content/posts/<slug>.md` | `/posts/<slug>/` |

### AI 填寫步驟

1. 讀對應的 `templates/*.md`。公開內容範例目前可能為空；以模板為準。維護說明見 `docs/how-this-site-works.md`（不上站）。
2. 複製模板到正確資料夾，檔名用 **小寫英文 + 連字號** slug。
3. 填齊 frontmatter；刪除模板裡的 HTML 註解。
4. 正文用繁體中文；`##` 當主要章節；可依內容增刪章節，但保持好掃讀。
5. 特殊區塊**只能**用既有 class：
   - `<p class="pull">…</p>`
   - `<div class="metric-grid">…</div>`（內含 `.metric` / `.metric__k` / `.metric__v`）
   - `<div class="outro">…</div>`
   - 連結請用 Markdown `[文字](url)`；**不要**寫 `<a href="https://…">https://…</a>`（會被自動連成巢狀空連結）
6. `draft: true` 的檔不會出現在站上；預設正式稿用 `false`。
7. **不要**為了單篇內容去改 `src/styles/global.css`、layout，或複製整頁 HTML。
8. **不要**把 `docs/`、`AGENTS.md`、`templates/`、`README.md` 的維護教學寫進公開站內容。
9. **不要**刪除使用者既有檔案，除非使用者逐字要求刪除。

內容分工：
- `content/projects/`：作品**介紹**（較短）
- `content/posts/`：技術**分享**（可關聯 `project` slug）
- `docs/`：只給作者／AI，不上站

### Frontmatter 速查

作品（`projects`）必填：`title`, `brand`, `summary`, `date`, `type`, `tech`  
選填：`url`, `tags`, `draft`

文章（`posts`）必填：`title`, `summary`, `date`  
選填：`topics`（固定多選：`engineering`／`ai`／`trading`／`work`／`notes`）, `tags`, `project`（作品 slug）, `draft`

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Also see project `README.md` for Cloudflare Pages deploy notes.

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
