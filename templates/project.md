---
# 必填
title: 頁面標題（短；用於瀏覽器分頁與 SEO，可與 brand 不同）
brand: 作品或產品顯示名（案例頁 hero 大標）
summary: 一兩句摘要（列表與 hero 副標；勿超過約 80 字）
date: YYYY-MM-DD
type: 個人作品 · 簡短類型標籤
tech:
  - 技術一
  - 技術二
# 選填
url: https://example.com
tags:
  - 小寫英文或簡短中文標籤
draft: false
---

<!--
使用方式（給 AI／作者）：
1. 複製本檔到 content/projects/<slug>.md
2. slug 用小寫英文與連字號，例如 bible-lighthouse
3. 刪除本註解；填齊 frontmatter；依下方章節骨架改寫（可增刪章節，但保留清晰 h2）
4. 站上品牌是「寫程式的工程師」；GitHub／repo 英文名是 engineer-writes；不要寫作者本名
5. 聯絡方式若有，寫在結語（例如該作品自己的 feedback 信箱），不要發明不存在的網域
6. 特別區塊請用既有 class，勿自創樣式或改 global.css
-->

## 為什麼值得寫下來

用 1～2 段說明：這是什麼、解決什麼問題、為什麼值得當成案例。

## 架構一句話

用短段落說明技術架構與部署（不必列完整 dependency）。

## 做法與取捨

條列或分段寫：有效做法、踩坑、為什麼這樣選。需要對照表時用 Markdown table。

| 做法 | 結果 |
| --- | --- |
| （做法） | （結果） |

## 關鍵體悟

需要強調一句話時：

<p class="pull">把最重要的結論放這裡。</p>

需要並陳 2～3 個指標／概念時：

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

## 給讀者的清單（可選）

1. 可帶走的建議一
2. 建議二
3. 建議三

<div class="outro">

## 結語

收束全文。可放成品連結與意見回饋信箱。

作品：<a href="https://example.com">https://example.com</a>  
意見回饋：feedback@example.com

</div>
