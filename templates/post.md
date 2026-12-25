---
# 必填
title: 文章標題
summary: 一兩句摘要（列表與 hero 副標；勿超過約 80 字）
date: YYYY-MM-DD
# 固定主題（多選）：engineering（工程實戰）| ai（AI 協作）| trading（交易思維）| work（工作與價值）| notes（思考隨筆）
topics:
  - engineering
tags:
  - 小寫英文或簡短中文標籤
# 選填：對應 content/projects/ 的檔名（不含 .md）
# 無關作品就刪掉整行；有作品務必填，並在結語連回 /projects/<slug>/
project: related-project-slug
draft: false
---

<!--
使用方式（給 AI／作者）：
1. 複製本檔到 content/posts/<slug>.md
2. slug 用小寫英文與連字號，例如 how-this-site-works
3. 刪除本註解；填齊 frontmatter；正文用繁體中文
4. 下方 ## 是建議骨架，可依題材增刪或改標題（時間線、嘗試一／二、指標對照等）；保持好掃讀即可
5. 純技術文可不填 project；若在講某個作品，填該作品 slug 並在結語放連結
6. 站上品牌是「寫程式的工程師」；repo 英文名 engineer-writes；不要寫作者本名；不要為了單篇去改版面或 global.css
7. 特殊區塊只能用既有 class（見下方示範）；連結用 Markdown [文字](url)，不要寫 <a href="…">https://…</a>
8. 若文中有分組數字／對照表，盡量附各組樣本數 n；若掃過多組參數才報告最好看的那組，要揭露或校正
-->

<p class="pull">可選：把全文最想先被讀到的一句話放這裡。</p>

## 背景

這篇要解決或說明什麼？讀者需要什麼前置知識？

## 重點

分段或條列寫核心內容。程式片段用 fenced code block。需要對照時用 Markdown table。

```text
（範例或指令）
```

| 項目 | 說明 |
| --- | --- |
| （項目） | （說明） |

需要並陳 2～3 個概念／指標時可用：

<div class="metric-grid">
  <div class="metric">
    <span class="metric__k">標籤</span>
    <span class="metric__v">一句說明</span>
  </div>
  <div class="metric">
    <span class="metric__k">標籤</span>
    <span class="metric__v">一句說明</span>
  </div>
  <div class="metric">
    <span class="metric__k">標籤</span>
    <span class="metric__v">一句說明</span>
  </div>
</div>

## 注意事項（可選）

- 容易踩的坑
- 適用／不適用的情境

<div class="outro">

## 結語

用短段落收束。有對應作品時連回作品頁。

相關作品頁：[/projects/related-project-slug/](/projects/related-project-slug/)

</div>
