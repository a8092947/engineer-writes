# 這個站怎麼維護內容（不上站）

本檔在 `docs/`，**不會**出現在公開網站。給作者與 AI 用。

## 為什麼用 Markdown

作品集與技術分享都會持續更新。若每頁手寫一整份 HTML，標題層級、間距與元件很容易漂掉。

這個站把**公開內容**放在 `content/`，把**版面**留在 `src/`，把**維護說明**放在 `docs/`。

## 兩種公開內容

| 資料夾 | 用途 |
| --- | --- |
| `content/projects/` | 作品**介紹**（較短） |
| `content/posts/` | 技術**分享**（可關聯作品） |

空白模板：`templates/project.md`、`templates/post.md`。細節見 `AGENTS.md`、`README.md`。

作品可以有自己的網域（例如某個專案在 `succ.work`），不必等於本站網域。

## 新增一篇的最短路徑

1. 複製對應的 `templates/*.md` 到 `content/projects/` 或 `content/posts/`。
2. 檔名用小寫英文與連字號（會變成網址路徑）。
3. 填齊 frontmatter；刪除模板註解。
4. 寫正文；需要引言或指標格時，沿用既有 HTML class。
5. 本機 `npm run dev` 預覽，確認後再部署。

**不要**把本檔或 `AGENTS.md`／`README.md` 的維護教學發成公開文章。
